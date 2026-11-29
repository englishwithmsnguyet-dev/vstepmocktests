// ==========================================================================
// VSTEP MOCK TESTS — TEACHER STUDENT MANAGEMENT & RESULTS DASHBOARD
// Cloud Sync: Firebase Realtime Database (vstep6868) + LocalStorage Backup
// ==========================================================================
(function () {
    const RTDB_BASE = "https://vstep6868-default-rtdb.firebaseio.com";
    const RTDB_NODE = "mocktest_results";
    const LOCAL_BACKUP_KEY = "vstep_mocktest_results_backup_v1";

    let cachedRecords = [];
    let activeTab = "results"; // "results" | "roster"
    let lastSubmittedRecordId = null;

    function esc(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function norm(str) {
        return String(str || "")
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[đĐ]/g, "d")
            .replace(/\s+/g, " ");
    }

    function slug(str) {
        return norm(str).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 32) || "sv";
    }

    function getLocalBackup() {
        try {
            const raw = localStorage.getItem(LOCAL_BACKUP_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === "object" ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function saveLocalBackup(mapObj) {
        try {
            localStorage.setItem(LOCAL_BACKUP_KEY, JSON.stringify(mapObj));
        } catch (e) {}
    }

    function getRosterMap() {
        return (typeof VALID_STUDENTS !== "undefined" && VALID_STUDENTS) ? VALID_STUDENTS : {};
    }

    function getTestTitle(testId) {
        if (typeof VSTEP_TESTS_DATA !== "undefined" && VSTEP_TESTS_DATA[testId] && VSTEP_TESTS_DATA[testId].title) {
            return VSTEP_TESTS_DATA[testId].title;
        }
        return testId || "VSTEP MOCK TEST";
    }

    function getBandBadgeClass(bandText) {
        const b = String(bandText || "").toUpperCase();
        if (b.includes("C1")) return "band-c1";
        if (b.includes("B2")) return "band-b2";
        if (b.includes("B1") && !b.includes("DƯỚI")) return "band-b1";
        if (b.includes("CHƯA")) return "band-empty";
        return "band-fail";
    }

    // ----------------------------------------------------------------------
    // 1. Cloud Sync: Save & Patch Student Exam Result
    // ----------------------------------------------------------------------
    async function recordSubmission(payload) {
        if (!payload || !payload.studentName) return null;
        const ts = Date.now();
        const id = `${payload.testId || "VSTEPTEST01"}_${slug(payload.studentClass)}_${slug(payload.studentName)}_${ts}`;
        const record = {
            id,
            submittedAt: ts,
            ...payload
        };
        lastSubmittedRecordId = id;

        // Save local backup immediately
        const localMap = getLocalBackup();
        localMap[id] = record;
        saveLocalBackup(localMap);

        // Save to Firebase RTDB (REST + SDK)
        try {
            await fetch(`${RTDB_BASE}/${RTDB_NODE}/${encodeURIComponent(id)}.json`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(record)
            });
        } catch (e) {
            console.warn("StudentManager RTDB PUT warning:", e);
        }

        try {
            if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length > 0 && firebase.database) {
                firebase.database().ref(`${RTDB_NODE}/${id}`).set(record).catch(() => {});
            }
        } catch (e) {}

        return id;
    }

    async function patchWritingScore(bundle) {
        if (!lastSubmittedRecordId || !bundle) return;
        const score = Number(bundle.finalScore || 0);
        let band = "DƯỚI B1";
        if (score >= 8.5) band = "BẬC 5 (C1)";
        else if (score >= 6.0) band = "BẬC 4 (B2)";
        else if (score >= 4.0) band = "BẬC 3 (B1)";

        const patch = {
            writingScore: Number(score.toFixed(1)),
            writingT1Score: Number((bundle.s1 || 0).toFixed(1)),
            writingT2Score: Number((bundle.s2 || 0).toFixed(1)),
            writingBand: band
        };

        const localMap = getLocalBackup();
        if (localMap[lastSubmittedRecordId]) {
            localMap[lastSubmittedRecordId] = { ...localMap[lastSubmittedRecordId], ...patch };
            saveLocalBackup(localMap);
        }

        try {
            await fetch(`${RTDB_BASE}/${RTDB_NODE}/${encodeURIComponent(lastSubmittedRecordId)}.json`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(patch)
            });
        } catch (e) {}
    }

    async function fetchAllRecords() {
        const merged = { ...getLocalBackup() };
        try {
            const res = await fetch(`${RTDB_BASE}/${RTDB_NODE}.json`, { cache: "no-store" });
            if (res.ok) {
                const cloudData = await res.json();
                if (cloudData && typeof cloudData === "object") {
                    Object.entries(cloudData).forEach(([k, v]) => {
                        if (v && typeof v === "object") {
                            merged[k] = { id: k, ...v };
                        }
                    });
                }
            }
        } catch (e) {
            console.warn("StudentManager RTDB fetch fallback to local:", e);
        }

        cachedRecords = Object.values(merged)
            .filter(r => r && r.studentName)
            .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0));
        return cachedRecords;
    }

    async function deleteRecord(recordId) {
        if (!recordId) return;
        const ok = confirm("Cô có chắc chắn muốn XOÁ lượt thi này khỏi hệ thống không?");
        if (!ok) return;

        const localMap = getLocalBackup();
        delete localMap[recordId];
        saveLocalBackup(localMap);

        try {
            await fetch(`${RTDB_BASE}/${RTDB_NODE}/${encodeURIComponent(recordId)}.json`, {
                method: "DELETE"
            });
        } catch (e) {}

        cachedRecords = cachedRecords.filter(r => r.id !== recordId);
        renderDashboardBody();
        if (typeof showToast === "function") {
            showToast("🗑️ Đã xoá lượt thi khỏi danh sách quản lý.", "success");
        }
    }

    // ----------------------------------------------------------------------
    // 2. Modal Shell & Tabs UI
    // ----------------------------------------------------------------------
    function ensureModalDOM() {
        if (document.getElementById("student-mgmt-modal")) return;

        const overlay = document.createElement("div");
        overlay.id = "student-mgmt-modal";
        overlay.className = "sm-overlay";
        overlay.style.display = "none";
        overlay.innerHTML = `
            <div class="sm-modal-card">
                <div class="sm-header">
                    <div class="sm-header-left">
                        <div class="sm-eyebrow"><i class="fa-solid fa-crown"></i> BẢNG ĐIỀU KHIỂN GIÁO VIÊN — ENGLISH WITH MISS NGUYET</div>
                        <h2>QUẢN LÝ HỌC VIÊN &amp; KẾT QUẢ THI THỬ VSTEP</h2>
                    </div>
                    <div class="sm-header-actions">
                        <button type="button" id="sm-btn-refresh" class="sm-hbtn sm-hbtn-light" title="Tải lại dữ liệu mới nhất từ đám mây">
                            <i class="fa-solid fa-arrows-rotate"></i> <span>Làm mới</span>
                        </button>
                        <button type="button" id="sm-btn-export" class="sm-hbtn sm-hbtn-emerald" title="Xuất bảng kết quả ra file Excel (CSV)">
                            <i class="fa-solid fa-file-excel"></i> <span>Xuất Excel</span>
                        </button>
                        <button type="button" id="sm-btn-close" class="sm-close-x" title="Đóng">&times;</button>
                    </div>
                </div>

                <div class="sm-kpi-strip" id="sm-kpi-strip"></div>

                <div class="sm-tabs-bar">
                    <button type="button" class="sm-tab-btn active" data-smtab="results">
                        <i class="fa-solid fa-table-list"></i> KẾT QUẢ ĐÃ NỘP BÀI
                    </button>
                    <button type="button" class="sm-tab-btn" data-smtab="roster">
                        <i class="fa-solid fa-users-viewfinder"></i> DANH SÁCH LỚP &amp; TÌNH TRẠNG THI
                    </button>
                </div>

                <div class="sm-filters-bar" id="sm-filters-bar">
                    <div class="sm-search-wrap">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="text" id="sm-search-input" placeholder="Tìm theo họ tên học viên...">
                    </div>
                    <select id="sm-filter-class" class="sm-select">
                        <option value="all">Tất cả các lớp</option>
                    </select>
                    <select id="sm-filter-test" class="sm-select">
                        <option value="all">Tất cả đề thi</option>
                        <option value="VSTEPTEST01">VSTEP MOCK TEST 01</option>
                        <option value="VSTEPTEST02">VSTEP MOCK TEST 02</option>
                        <option value="VSTEPTEST03">VSTEP MOCK TEST 03</option>
                    </select>
                    <select id="sm-filter-integrity" class="sm-select">
                        <option value="all">Tất cả trạng thái</option>
                        <option value="clean">✅ Trung thực (0 chuyển tab)</option>
                        <option value="warn">⚠️ Có chuyển tab (≥ 1 lần)</option>
                    </select>
                </div>

                <div class="sm-body" id="sm-body">
                    <div class="sm-loading"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải kết quả học viên...</div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Student Detail Sub-Modal
        const detailOverlay = document.createElement("div");
        detailOverlay.id = "student-detail-modal";
        detailOverlay.className = "sm-overlay sm-detail-overlay";
        detailOverlay.style.display = "none";
        detailOverlay.innerHTML = `
            <div class="sm-detail-card">
                <div class="sm-detail-header">
                    <div>
                        <div class="sm-eyebrow"><i class="fa-solid fa-file-invoice"></i> CHI TIẾT BÀI THI HỌC VIÊN</div>
                        <h3 id="sm-detail-title">—</h3>
                    </div>
                    <button type="button" id="sm-detail-close" class="sm-close-x">&times;</button>
                </div>
                <div class="sm-detail-body" id="sm-detail-body"></div>
            </div>
        `;
        document.body.appendChild(detailOverlay);

        // Event bindings
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeModal();
        });
        detailOverlay.addEventListener("click", (e) => {
            if (e.target === detailOverlay) closeDetailModal();
        });
        document.getElementById("sm-btn-close").onclick = closeModal;
        document.getElementById("sm-detail-close").onclick = closeDetailModal;
        document.getElementById("sm-btn-refresh").onclick = async () => {
            const btn = document.getElementById("sm-btn-refresh");
            btn.classList.add("spinning");
            await fetchAllRecords();
            populateClassOptions();
            renderDashboardBody();
            setTimeout(() => btn.classList.remove("spinning"), 350);
            if (typeof showToast === "function") showToast("🔄 Đã cập nhật dữ liệu kết quả mới nhất!", "success");
        };
        document.getElementById("sm-btn-export").onclick = exportFilteredCSV;

        overlay.querySelectorAll(".sm-tab-btn").forEach(btn => {
            btn.onclick = () => {
                activeTab = btn.dataset.smtab;
                overlay.querySelectorAll(".sm-tab-btn").forEach(b => b.classList.toggle("active", b === btn));
                const integSel = document.getElementById("sm-filter-integrity");
                if (integSel) integSel.style.display = activeTab === "results" ? "" : "none";
                renderDashboardBody();
            };
        });

        ["sm-search-input", "sm-filter-class", "sm-filter-test", "sm-filter-integrity"].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener(id === "sm-search-input" ? "input" : "change", renderDashboardBody);
            }
        });
    }

    function populateClassOptions() {
        const sel = document.getElementById("sm-filter-class");
        if (!sel) return;
        const prev = sel.value || "all";
        const classSet = new Set(Object.keys(getRosterMap()));
        cachedRecords.forEach(r => {
            if (r.studentClass) classSet.add(String(r.studentClass).trim().toUpperCase());
        });
        const sorted = Array.from(classSet).sort();
        sel.innerHTML = `<option value="all">Tất cả các lớp (${sorted.length})</option>` +
            sorted.map(c => `<option value="${esc(c)}">Lớp ${esc(c)}</option>`).join("");
        if (prev && (prev === "all" || sorted.includes(prev))) {
            sel.value = prev;
        }
    }

    function getFilteredRecords() {
        const q = norm(document.getElementById("sm-search-input")?.value || "");
        const cls = document.getElementById("sm-filter-class")?.value || "all";
        const tid = document.getElementById("sm-filter-test")?.value || "all";
        const integ = document.getElementById("sm-filter-integrity")?.value || "all";

        return cachedRecords.filter(r => {
            if (q && !norm(r.studentName).includes(q) && !norm(r.studentClass).includes(q)) return false;
            if (cls !== "all" && String(r.studentClass || "").trim().toUpperCase() !== cls) return false;
            if (tid !== "all" && r.testId !== tid) return false;
            const tc = Number(r.tabSwitchCount || 0);
            if (integ === "clean" && tc > 0) return false;
            if (integ === "warn" && tc === 0) return false;
            return true;
        });
    }

    function renderKPIs(filtered) {
        const kpiEl = document.getElementById("sm-kpi-strip");
        if (!kpiEl) return;

        const cls = document.getElementById("sm-filter-class")?.value || "all";
        const roster = getRosterMap();
        let totalRosterCount = 0;
        if (cls !== "all" && roster[cls]) {
            totalRosterCount = roster[cls].length;
        } else {
            Object.values(roster).forEach(arr => { totalRosterCount += arr.length; });
        }

        const uniqueStudents = new Set(filtered.map(r => `${String(r.studentClass || "").toUpperCase()}::${norm(r.studentName)}`));
        const cleanCount = filtered.filter(r => Number(r.tabSwitchCount || 0) === 0).length;
        const warnCount = filtered.length - cleanCount;

        const avgL = filtered.length
            ? (filtered.reduce((s, r) => s + Number(r.listVstep || 0), 0) / filtered.length).toFixed(1)
            : "0.0";
        const avgR = filtered.length
            ? (filtered.reduce((s, r) => s + Number(r.readVstep || 0), 0) / filtered.length).toFixed(1)
            : "0.0";

        kpiEl.innerHTML = `
            <div class="sm-kpi-card kpi-indigo">
                <div class="sm-kpi-lbl"><i class="fa-solid fa-file-circle-check"></i> Tổng lượt đã nộp</div>
                <div class="sm-kpi-val">${filtered.length}</div>
                <div class="sm-kpi-sub">lượt thi khớp bộ lọc</div>
            </div>
            <div class="sm-kpi-card kpi-blue">
                <div class="sm-kpi-lbl"><i class="fa-solid fa-user-graduate"></i> Học viên đã thi</div>
                <div class="sm-kpi-val">${uniqueStudents.size}<span> / ${totalRosterCount || uniqueStudents.size}</span></div>
                <div class="sm-kpi-sub">${cls === "all" ? "toàn bộ các lớp" : "trong lớp " + esc(cls)}</div>
            </div>
            <div class="sm-kpi-card kpi-emerald">
                <div class="sm-kpi-lbl"><i class="fa-solid fa-shield-halved"></i> Đánh giá trung thực</div>
                <div class="sm-kpi-val">${cleanCount} <small class="kpi-warn-mini">• ${warnCount} cảnh báo</small></div>
                <div class="sm-kpi-sub">0 lần chuyển tab / có chuyển tab</div>
            </div>
            <div class="sm-kpi-card kpi-amber">
                <div class="sm-kpi-lbl"><i class="fa-solid fa-chart-line"></i> Điểm TB Nghe &amp; Đọc</div>
                <div class="sm-kpi-val">${avgL} <small>/ ${avgR}</small></div>
                <div class="sm-kpi-sub">Listening TB • Reading TB (thang 10)</div>
            </div>
        `;
    }

    function renderDashboardBody() {
        const body = document.getElementById("sm-body");
        if (!body) return;
        const filtered = getFilteredRecords();
        renderKPIs(filtered);

        if (activeTab === "roster") {
            renderRosterTab(body);
            return;
        }

        if (!filtered.length) {
            body.innerHTML = `
                <div class="sm-empty">
                    <i class="fa-solid fa-folder-open"></i>
                    <h4>Chưa có dữ liệu kết quả thi khớp bộ lọc</h4>
                    <p>Ngay khi học viên bấm <strong>Nộp bài</strong> trên hệ thống, điểm 4 kỹ năng, bài viết Writing và trạng thái trung thực sẽ tự động đồng bộ về đây.</p>
                </div>
            `;
            return;
        }

        const rowsHtml = filtered.map((r, idx) => {
            const tc = Number(r.tabSwitchCount || 0);
            const integHtml = tc === 0
                ? `<span class="sm-pill pill-clean"><i class="fa-solid fa-shield-halved"></i> Trung thực</span>`
                : `<span class="sm-pill pill-warn" title="${esc((r.tabSwitchLog || []).join(' • '))}"><i class="fa-solid fa-triangle-exclamation"></i> ${tc} lần tab</span>`;

            const writingHtml = typeof r.writingScore === "number"
                ? `<div class="sm-score-main text-amber">${r.writingScore.toFixed(1)}/10</div><div class="sm-score-sub">${r.writingWords || 0} từ • ${esc(r.writingBand || "")}</div>`
                : `<div class="sm-score-main">${r.writingWords || 0} từ</div><div class="sm-score-sub">2 Tasks</div>`;

            return `
                <tr>
                    <td class="sm-td-idx">${idx + 1}</td>
                    <td>
                        <div class="sm-student-name">${esc(r.studentName)}</div>
                        <span class="sm-class-tag">${esc(r.studentClass || "—")}</span>
                    </td>
                    <td>
                        <div class="sm-test-tag">${esc(r.testId || "—")}</div>
                        <div class="sm-score-sub">${esc(r.submitTimeText || "")}</div>
                        <div class="sm-score-sub"><i class="fa-regular fa-clock"></i> ${esc(r.durationText || "")}</div>
                    </td>
                    <td>
                        <div class="sm-score-main text-violet">${r.listScore ?? 0}/35 <small>(${r.listVstep || "0.0"})</small></div>
                        <span class="score-band-pill ${getBandBadgeClass(r.listBand)}">${esc(r.listBand || "—")}</span>
                    </td>
                    <td>
                        <div class="sm-score-main text-emerald">${r.readScore ?? 0}/40 <small>(${r.readVstep || "0.0"})</small></div>
                        <span class="score-band-pill ${getBandBadgeClass(r.readBand)}">${esc(r.readBand || "—")}</span>
                    </td>
                    <td>${writingHtml}</td>
                    <td>
                        <div class="sm-score-main text-pink">${r.speakingRecCount ?? 0}/3</div>
                        <div class="sm-score-sub">bản thu âm</div>
                    </td>
                    <td>${integHtml}</td>
                    <td class="sm-td-actions">
                        <button type="button" class="sm-act-btn btn-view" onclick="VstepStudentManager.openDetail('${esc(r.id)}')">
                            <i class="fa-solid fa-eye"></i> Chi tiết
                        </button>
                        <button type="button" class="sm-act-btn btn-del" onclick="VstepStudentManager.deleteRecord('${esc(r.id)}')" title="Xoá lượt thi này">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join("");

        body.innerHTML = `
            <div class="sm-table-wrap">
                <table class="sm-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Học viên &amp; Lớp</th>
                            <th>Đề thi &amp; Thời gian</th>
                            <th>Listening</th>
                            <th>Reading</th>
                            <th>Writing</th>
                            <th>Speaking</th>
                            <th>Trung thực</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        `;
    }

    function renderRosterTab(body) {
        const roster = getRosterMap();
        const clsFilter = document.getElementById("sm-filter-class")?.value || "all";
        const tidFilter = document.getElementById("sm-filter-test")?.value || "all";
        const q = norm(document.getElementById("sm-search-input")?.value || "");

        const classKeys = clsFilter !== "all" && roster[clsFilter]
            ? [clsFilter]
            : Object.keys(roster).sort();

        if (!classKeys.length) {
            body.innerHTML = `<div class="sm-empty"><i class="fa-solid fa-users-slash"></i><h4>Không tìm thấy danh sách lớp.</h4></div>`;
            return;
        }

        // Index latest submission per class + normalized student name
        const subMap = {};
        cachedRecords.forEach(r => {
            if (tidFilter !== "all" && r.testId !== tidFilter) return;
            const key = `${String(r.studentClass || "").trim().toUpperCase()}::${norm(r.studentName)}`;
            if (!subMap[key] || (r.submittedAt || 0) > (subMap[key].submittedAt || 0)) {
                subMap[key] = r;
            }
        });

        let html = "";
        classKeys.forEach(cls => {
            const students = (roster[cls] || []).filter(st => !q || norm(st).includes(q));
            if (!students.length) return;
            const doneCount = students.filter(st => Boolean(subMap[`${cls}::${norm(st)}`])).length;

            const rows = students.map((st, i) => {
                const rec = subMap[`${cls}::${norm(st)}`];
                if (!rec) {
                    return `
                        <tr class="sm-row-pending">
                            <td class="sm-td-idx">${i + 1}</td>
                            <td><strong>${esc(st)}</strong></td>
                            <td><span class="sm-pill pill-pending"><i class="fa-regular fa-clock"></i> Chưa thi</span></td>
                            <td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td>
                        </tr>
                    `;
                }
                const tc = Number(rec.tabSwitchCount || 0);
                return `
                    <tr>
                        <td class="sm-td-idx">${i + 1}</td>
                        <td><strong>${esc(st)}</strong></td>
                        <td><span class="sm-pill pill-done"><i class="fa-solid fa-circle-check"></i> Đã thi (${esc(rec.testId)})</span></td>
                        <td><strong>${rec.listScore ?? 0}/35</strong> (${rec.listVstep || "0.0"})</td>
                        <td><strong>${rec.readScore ?? 0}/40</strong> (${rec.readVstep || "0.0"})</td>
                        <td>${typeof rec.writingScore === "number" ? `<strong>${rec.writingScore.toFixed(1)}/10</strong>` : `${rec.writingWords || 0} từ`}</td>
                        <td>${rec.speakingRecCount ?? 0}/3 phần</td>
                        <td>${tc === 0 ? `<span class="sm-pill pill-clean">Trung thực</span>` : `<span class="sm-pill pill-warn">${tc} lần tab</span>`}</td>
                        <td>
                            <button type="button" class="sm-act-btn btn-view" onclick="VstepStudentManager.openDetail('${esc(rec.id)}')">
                                <i class="fa-solid fa-eye"></i> Xem bài
                            </button>
                        </td>
                    </tr>
                `;
            }).join("");

            html += `
                <div class="sm-roster-section">
                    <div class="sm-roster-head">
                        <span><i class="fa-solid fa-users"></i> LỚP ${esc(cls)}</span>
                        <span class="sm-roster-stat">Đã thi: <strong>${doneCount} / ${students.length}</strong> học viên</span>
                    </div>
                    <div class="sm-table-wrap">
                        <table class="sm-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Họ và tên học viên</th>
                                    <th>Tình trạng</th>
                                    <th>Listening</th>
                                    <th>Reading</th>
                                    <th>Writing</th>
                                    <th>Speaking</th>
                                    <th>Trung thực</th>
                                    <th>Xem chi tiết</th>
                                </tr>
                            </thead>
                            <tbody>${rows}</tbody>
                        </table>
                    </div>
                </div>
            `;
        });

        body.innerHTML = html || `<div class="sm-empty"><i class="fa-solid fa-magnifying-glass"></i><h4>Không có học viên nào khớp từ khoá tìm kiếm.</h4></div>`;
    }

    // ----------------------------------------------------------------------
    // 3. Detailed Student Submission Inspector Sub-Modal
    // ----------------------------------------------------------------------
    function buildAnswerChipsHTML(testId, skill, userAnsMap) {
        if (typeof VSTEP_TESTS_DATA === "undefined" || !VSTEP_TESTS_DATA[testId]) return "";
        const ansMap = userAnsMap || {};
        const qs = [];
        if (skill === "listening") {
            (VSTEP_TESTS_DATA[testId].listening || []).forEach(p => (p.questions || []).forEach(q => qs.push(q)));
        } else if (skill === "reading") {
            (VSTEP_TESTS_DATA[testId].reading?.parts || []).forEach(p => (p.questions || []).forEach(q => qs.push(q)));
        }
        return qs.map(q => {
            const ua = ansMap[q.id] || ansMap[String(q.id)] || "";
            const ok = ua && ua === q.correctAnswer;
            const cls = !ua ? "chip-skip" : (ok ? "chip-ok" : "chip-wrong");
            const title = `Câu ${q.id}: HV chọn ${ua || "Bỏ trống"} • Đáp án đúng: ${q.correctAnswer}`;
            return `<span class="sm-ans-chip ${cls}" title="${esc(title)}">${q.id}:${ua || "–"}</span>`;
        }).join("");
    }

    function openDetail(recordId) {
        const rec = cachedRecords.find(r => r.id === recordId);
        if (!rec) return;
        const overlay = document.getElementById("student-detail-modal");
        const titleEl = document.getElementById("sm-detail-title");
        const bodyEl = document.getElementById("sm-detail-body");
        if (!overlay || !bodyEl) return;

        titleEl.textContent = `${rec.studentName} — Lớp ${rec.studentClass || "—"} (${getTestTitle(rec.testId)})`;

        const tc = Number(rec.tabSwitchCount || 0);
        const logs = Array.isArray(rec.tabSwitchLog) ? rec.tabSwitchLog : [];
        const integBanner = tc === 0
            ? `<div class="vstep-integrity-box integrity-clean"><div class="vstep-integrity-icon"><i class="fa-solid fa-shield-halved"></i></div><div class="vstep-integrity-content"><div class="vstep-integrity-title">TRUNG THỰC 100% — KHÔNG PHÁT HIỆN CHUYỂN TAB</div><div class="vstep-integrity-desc">Học viên làm bài nghiêm túc từ đầu đến cuối (${esc(rec.durationText || "—")} • Nộp lúc ${esc(rec.submitTimeText || "—")}).</div></div><div class="vstep-integrity-count">0 lần</div></div>`
            : `<div class="vstep-integrity-box integrity-warn"><div class="vstep-integrity-icon"><i class="fa-solid fa-triangle-exclamation"></i></div><div class="vstep-integrity-content"><div class="vstep-integrity-title">CẢNH BÁO — CHUYỂN TAB ${tc} LẦN</div><div class="vstep-integrity-desc">${logs.length ? "Các mốc chuyển tab: " + esc(logs.join(" • ")) : "Hệ thống ghi nhận rời khỏi màn hình thi."}</div></div><div class="vstep-integrity-count">${tc} lần</div></div>`;

        const wScoreDisplay = typeof rec.writingScore === "number"
            ? `${rec.writingScore.toFixed(1)} / 10`
            : `${rec.writingWords || 0} từ`;
        const wSubDisplay = typeof rec.writingScore === "number"
            ? `Task 1: ${rec.writingT1Score ?? "—"} • Task 2: ${rec.writingT2Score ?? "—"} (${rec.writingWords || 0} từ)`
            : `Chưa có điểm AI • Tổng ${rec.writingWords || 0} từ`;

        bodyEl.innerHTML = `
            ${integBanner}

            <div class="vstep-report-skills-grid" style="margin-top:14px;">
                <div class="vstep-rskill-card rskill-listening">
                    <div class="vstep-rskill-head"><span><i class="fa-solid fa-headphones"></i> LISTENING</span><span class="score-band-pill ${getBandBadgeClass(rec.listBand)}">${esc(rec.listBand || "—")}</span></div>
                    <div class="vstep-rskill-score">${rec.listScore ?? 0}/35</div>
                    <div class="vstep-rskill-sub">Quy đổi VSTEP: ${esc(rec.listVstep || "0.0")} / 10 (Đã làm ${rec.listAnswered ?? 0}/35)</div>
                </div>
                <div class="vstep-rskill-card rskill-reading">
                    <div class="vstep-rskill-head"><span><i class="fa-solid fa-book-open"></i> READING</span><span class="score-band-pill ${getBandBadgeClass(rec.readBand)}">${esc(rec.readBand || "—")}</span></div>
                    <div class="vstep-rskill-score">${rec.readScore ?? 0}/40</div>
                    <div class="vstep-rskill-sub">Quy đổi VSTEP: ${esc(rec.readVstep || "0.0")} / 10 (Đã làm ${rec.readAnswered ?? 0}/40)</div>
                </div>
                <div class="vstep-rskill-card rskill-writing">
                    <div class="vstep-rskill-head"><span><i class="fa-solid fa-pen-nib"></i> WRITING</span><span class="score-band-pill ${getBandBadgeClass(rec.writingBand || "2 Tasks")}">${esc(rec.writingBand || "2 Tasks")}</span></div>
                    <div class="vstep-rskill-score">${wScoreDisplay}</div>
                    <div class="vstep-rskill-sub">${wSubDisplay}</div>
                </div>
                <div class="vstep-rskill-card rskill-speaking">
                    <div class="vstep-rskill-head"><span><i class="fa-solid fa-microphone-lines"></i> SPEAKING</span><span class="score-band-pill pill-pink">3 Parts</span></div>
                    <div class="vstep-rskill-score">${rec.speakingRecCount ?? 0}/3 phần</div>
                    <div class="vstep-rskill-sub">Số phần đã ghi âm trong bài thi</div>
                </div>
            </div>

            <div class="sm-detail-section">
                <h4><i class="fa-solid fa-headphones text-violet"></i> Chi tiết đáp án Listening (di chuột vào từng ô để xem đáp án đúng)</h4>
                <div class="sm-chips-grid">${buildAnswerChipsHTML(rec.testId, "listening", rec.answersListening)}</div>
            </div>

            <div class="sm-detail-section">
                <h4><i class="fa-solid fa-book-open text-emerald"></i> Chi tiết đáp án Reading (di chuột vào từng ô để xem đáp án đúng)</h4>
                <div class="sm-chips-grid">${buildAnswerChipsHTML(rec.testId, "reading", rec.answersReading)}</div>
            </div>

            <div class="sm-detail-section">
                <h4><i class="fa-solid fa-pen-nib text-amber"></i> Bài làm Writing của học viên</h4>
                <div class="sm-essays-grid">
                    <div class="sm-essay-box">
                        <div class="sm-essay-lbl">TASK 1 — LETTER WRITING (${(rec.essay1 || "").trim() ? (rec.essay1 || "").trim().split(/\s+/).length : 0} từ)</div>
                        <div class="sm-essay-text">${rec.essay1 ? esc(rec.essay1) : "<em>Học viên chưa nhập bài viết Task 1.</em>"}</div>
                    </div>
                    <div class="sm-essay-box">
                        <div class="sm-essay-lbl">TASK 2 — ESSAY WRITING (${(rec.essay2 || "").trim() ? (rec.essay2 || "").trim().split(/\s+/).length : 0} từ)</div>
                        <div class="sm-essay-text">${rec.essay2 ? esc(rec.essay2) : "<em>Học viên chưa nhập bài viết Task 2.</em>"}</div>
                    </div>
                </div>
            </div>
        `;

        overlay.style.display = "flex";
    }

    function closeDetailModal() {
        const overlay = document.getElementById("student-detail-modal");
        if (overlay) overlay.style.display = "none";
    }

    // ----------------------------------------------------------------------
    // 4. Export CSV for Excel (UTF-8 with BOM for Vietnamese support)
    // ----------------------------------------------------------------------
    function exportFilteredCSV() {
        const rows = getFilteredRecords();
        if (!rows.length) {
            if (typeof showToast === "function") showToast("Chưa có dữ liệu để xuất Excel.", "info");
            return;
        }
        const headers = [
            "STT", "Họ và tên", "Lớp", "Mã đề", "Giờ nộp", "Thời gian làm",
            "Listening (câu)", "Listening (VSTEP /10)", "Listening Bậc",
            "Reading (câu)", "Reading (VSTEP /10)", "Reading Bậc",
            "Writing (số từ)", "Writing (điểm AI /10)", "Speaking (phần thu âm)",
            "Chuyển tab (lần)", "Đánh giá trung thực"
        ];
        const csvCell = (val) => `"${String(val == null ? "" : val).replace(/"/g, '""')}"`;
        const lines = [headers.map(csvCell).join(",")];
        rows.forEach((r, i) => {
            const tc = Number(r.tabSwitchCount || 0);
            lines.push([
                i + 1,
                r.studentName,
                r.studentClass,
                r.testId,
                r.submitTimeText,
                r.durationText,
                `${r.listScore ?? 0}/35`,
                r.listVstep || "0.0",
                r.listBand || "",
                `${r.readScore ?? 0}/40`,
                r.readVstep || "0.0",
                r.readBand || "",
                r.writingWords || 0,
                typeof r.writingScore === "number" ? r.writingScore.toFixed(1) : "",
                `${r.speakingRecCount ?? 0}/3`,
                tc,
                tc === 0 ? "Trung thực" : `Chuyển tab ${tc} lần`
            ].map(csvCell).join(","));
        });

        const blob = new Blob(["\ufeff" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const today = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `Ket_Qua_Hoc_Vien_VSTEP_${today}.csv`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
        if (typeof showToast === "function") showToast("📊 Đã tải file bảng điểm Excel (.csv)!", "success");
    }

    async function openModal() {
        ensureModalDOM();
        const overlay = document.getElementById("student-mgmt-modal");
        overlay.style.display = "flex";
        const body = document.getElementById("sm-body");
        body.innerHTML = `<div class="sm-loading"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải kết quả học viên từ hệ thống...</div>`;
        await fetchAllRecords();
        populateClassOptions();
        renderDashboardBody();
    }

    function closeModal() {
        const overlay = document.getElementById("student-mgmt-modal");
        if (overlay) overlay.style.display = "none";
    }

    window.VstepStudentManager = {
        recordSubmission,
        patchWritingScore,
        openModal,
        closeModal,
        openDetail,
        deleteRecord
    };
})();
