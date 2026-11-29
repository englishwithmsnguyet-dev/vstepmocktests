
const VALID_STUDENTS = {
    "CB210": [
        "Nguyễn Võ Thành Đạt", "Lê Huỳnh Thanh Duy", "Nguyễn Cao Kỳ Duyên", "Đào Ngọc Hân", 
        "Trần Văn Hữu", "Trần Văn Kim Khoa", "Nguyễn Thanh Nâng", "Huỳnh Kỳ Nguyên", 
        "Võ Thị Kim Nguyên", "Võ Hùng Sanh", "Tiền Thị Thanh Thảo", "Trần Thị Thanh Thảo", 
        "Đặng Thị Kim Thoa", "Trần Thị Tiên Tiên", "Lê Kim Tuyền"
    ],
    "CB211": [
        "Hồ Anh Quân", "Lê Thành Nghiệp", "Lê Khánh Lâm", "Huỳnh Thị Ngọc Thắm", 
        "Mai Trần Xuân Mai", "Lê Thị Uyển Nhi", "Nguyễn Thụy Thanh Trúc"
    ],
    "CB213": [
        "Nguyễn Quốc Anh", "Hoàng Hợp Minh Châu", "Đặng Châu Gia Huy", "Trần Minh Tuệ Mẩn", 
        "Trần Minh Tuệẫn", "Đặng Thị Trúc Măng", "Trương Thị Kha My", "Ngô Diễm My", 
        "Chiêm Chúc Ngân", "Huỳnh Thị Yến Nhi", "Phạm Nguyễn Tâm Như", "Phạm Nhựt Tiến", 
        "Phạm Nhật Tiến", "Lê Thị Tú Trinh", "Trần Ngọc Vinh"
    ],
    "ONB103": [
        "Nguyễn Thị Duy", "Phạm Trần Mỹ Hân", "Trịnh Thị Thu Hiền", "Nguyễn Hoàng Kha", 
        "Phạm Thị Út Lụa", "Phạm Thị Út Lua", "Lê Huỳnh Diễm My", "Nguyễn Thị Ngọc Mỹ", 
        "Huỳnh Thị Kim Ngân", "Trần Thị Kim Ngân", "Nguyễn Thị Tiểu Phụng", "Trần Yến Phụng", 
        "Phạm Ngọc Thạch", "Cao Thị Thu Trang", "Nguyễn Thị Thanh Tuyền", "Trần Phạm Phương Uyên", 
        "Trần Ngô Mỹ Vy"
    ],
    "B212": [
        "Nguyễn Duy Hồng Anh", "Nguyễn Ngọc Minh Anh", "Nguyễn Lê Mỹ Hân", "Nguyễn Hồng Minh Huy", 
        "Nguyễn Quốc Khải", "Đoàn Nguyễn Đình Khang", "Lê Nguyễn Gia Khánh", "Nguyễn Hữu Khánh", 
        "Hồ Thị Ngọc Lan", "Trần Thị Hồng Lỉnh", "Võ Thị Triệu Minh", "Hứa Đình Nghi", 
        "Võ Thị Bảo Ngọc", "Lê Tiến Phát", "Nguyễn Kim Tiền", "Lê Thị Bảo Trân", 
        "Võ Thị Diễm Trinh", "Nguyễn Tấn Trung", "Nguyễn Tiến Trung", "Trần Thị Ánh Tuyết", 
        "Đặng Nguyễn Khánh Uyên", "Nguyễn Thị Chúc Yến"
    ],
    "CB206": [
        "Văn Như Anh", "Nguyễn Thị Vân Anh", "Nguyễn Thị Hồng Duyên", "Nguyễn Thị Thúy Hồng",
        "Trương Ngọc Nhi", "Nguyễn Phạm Như Quỳnh", "Trần Lê Quỳnh", "Thị Mỹ Tâm", "Ông Lê Thành",
        "Trần Nguyễn Thanh Thảo", "Phan Nhật Thiện", "Nguyễn Mỹ Tiên", "Trần Thị Cẩm Tiên",
        "Võ Trần Bảo Tính", "Trương Thanh Toàn", "Phạm Ngọc Trâm", "Nguyễn Võ Bảo Trân"
    ],
    "CB219": [
        "Lưu Thị Vân Anh", "Nguyễn Tuấn Anh", "Trần Thị Huỳnh Duy", "Duy Thị Quỳnh Hân",
        "Trần Thị Xuân Hoa", "Nguyễn Phạm Khang", "Đặng Văn Khánh", "Chim Nhật Luân",
        "Lư Vĩnh Phúc", "Nguyễn Chí Thiện", "Trần Thị Ngọc Thơ", "Huỳnh Yến Trang",
        "Thị Thu Trinh", "Nguyễn Thị Mỹ Xuyên", "Nguyễn Như Ý"
    ],
    "CB220": [
        "Lý Quốc Dũng", "Phan Minh Khôi", "Huỳnh Văn My", "Mai Thúy Ngân",
        "Võ Huỳnh Thảo Nguyên", "Đặng Dũ Nguyên", "Nguyễn Gia Nguyễn", "Trương Thị Thảo Như",
        "Huỳnh Nhật Phát", "Nguyễn Huỳnh Thanh Sơn", "Thái Nhựt Thịnh", "Trần Nguyễn Huỳnh Trâm",
        "Nguyễn Thị Tường Vi", "Lê Tường Vy", "Bùi Ngọc Như Ý"
    ]
};

function normalizeVietnameseName(str) {
    if (!str) return '';
    return str.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').replace(/\s+/g, ' ');
}
/* ==========================================================================
   VSTEP 4-SKILLS INTERACTIVE PORTAL - CORE SCRIPT
   Logic: Webcam capture, Audio Recording, Dynamic Timers, Visualizers
   ========================================================================== */

// 1. IndexedDB Manager (VstepMockDB)
const VstepDB = {
    dbName: "VstepMock4SkillsDB",
    dbVersion: 1,
    db: null,

    init() {
        return new Promise((resolve, reject) => {
            if (this.db) return resolve(this.db);
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains("answers")) {
                    db.createObjectStore("answers", { keyPath: "testId" });
                }
                if (!db.objectStoreNames.contains("recordings")) {
                    db.createObjectStore("recordings", { keyPath: "id" }); // id = testId_partId
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                resolve(this.db);
            };

            request.onerror = (event) => {
                console.error("IndexedDB error:", event.target.error);
                reject(event.target.error);
            };
        });
    },

    async saveAnswers(testId, answersData) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction("answers", "readwrite");
            const store = transaction.objectStore("answers");
            const data = {
                testId: testId,
                answers: answersData,
                timestamp: Date.now()
            };
            const request = store.put(data);
            request.onsuccess = () => resolve(true);
            request.onerror = (e) => reject(e.target.error);
        });
    },

    async getAnswers(testId) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction("answers", "readonly");
            const store = transaction.objectStore("answers");
            const request = store.get(testId);
            request.onsuccess = (e) => resolve(e.target.result ? e.target.result.answers : null);
            request.onerror = (e) => reject(e.target.error);
        });
    },

    async saveAudioRecording(testId, partId, blob) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction("recordings", "readwrite");
            const store = transaction.objectStore("recordings");
            const id = `${testId}_${partId}`;
            const data = {
                id: id,
                testId: testId,
                partId: partId,
                audioBlob: blob,
                timestamp: Date.now()
            };
            const request = store.put(data);
            request.onsuccess = () => resolve(true);
            request.onerror = (e) => reject(e.target.error);
        });
    },

    async getAudioRecording(testId, partId) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction("recordings", "readonly");
            const store = transaction.objectStore("recordings");
            const id = `${testId}_${partId}`;
            const request = store.get(id);
            request.onsuccess = (e) => resolve(e.target.result ? e.target.result.audioBlob : null);
            request.onerror = (e) => reject(e.target.error);
        });
    },

    async clearAll(testId) {
        const db = await this.init();
        const tx = db.transaction(["answers", "recordings"], "readwrite");
        tx.objectStore("answers").delete(testId);
        // Clear matching recordings
        const recStore = tx.objectStore("recordings");
        for (let part = 1; part <= 3; part++) {
            recStore.delete(`${testId}_${part}`);
        }
        return new Promise((resolve) => {
            tx.oncomplete = () => resolve(true);
        });
    }
};

// 2. Application State & Passwords
const TEST_PASSWORDS = {
    "VSTEP01": "ptmn2896",
    "VSTEP02": "ptmn2412",
    "VSTEP03": "ptmn2805"
};

const state = {
    testId: "VSTEPTEST01", // Key for data database (string code matching list)
    testData: null,
    candidatePhoto: null,
    candidateName: "Nguyệt Phạm",
    candidateClass: "12A1", // Candidate Class
    candidateAccount: "VSTEP01", // Candidate Account mapped to selected Test
    candidateCode: "VSTEPTEST01", // Displays selected Test Code
    
    // Exam status
    activeSkill: "listening", // 'listening', 'reading', 'writing', 'speaking'
    activePart: 1,
    
    // Timer statuses
    globalInterval: null,
    skillTimers: {
        listening: 47 * 60,
        reading: 60 * 60,
        writing: 60 * 60,
        speaking: 12 * 60
    },
    skillTimeRemaining: {
        listening: 0,
        reading: 0,
        writing: 0,
        speaking: 0
    },

    // Candidates Answers
    answers: {
        listening: {}, // { questionId: chosenAnswer }
        reading: {},    // { questionId: chosenAnswer }
        writing: {},    // { partId: writtenText }
    },
    
    // Speaking Test status
    speakingStage: "prep", // 'prep', 'speak'
    speakingTimerInterval: null,
    speakingTimeRemaining: 0,
    speakingMediaRecorder: null,
    speakingAudioChunks: [],
    speakingStream: null,
    speakingRecordingsCache: {}, // { `${testId}_${partId}`: Blob }
    speakingStopPromise: null,
    
    // Audio contexts for notification & visualization
    audioContext: null,
    analyser: null,
    visualizerInterval: null,
    
    // Device check variables
    webcamStream: null,
    deviceCheckRecorder: null,
    deviceCheckChunks: [],
    deviceCheckBlob: null,
    deviceAudioCtx: null,
    deviceAnalyser: null,
    deviceVisualizerInterval: null,
    
    // Listening compliance audio players
    listeningAudioElement: null,
    activeListeningAudios: {}, // { audioId: Audio }
    listeningAudioPlayed: {}, // { audioId/partId: boolean }
    listeningConversationIndex: 0,
    
    // Highlighter status
    highlightModeActive: false,

    // Teacher Freedom Mode flags
    isTeacher: false,
    timerPaused: false,

    // In-Exam Review Mode & Real Tab-Switch Integrity Tracking
    isReviewMode: false,
    examStartTime: null,
    tabSwitchCount: 0,
    tabSwitchLog: [],
    lastTabSwitchTs: 0,
    writingReviewTab: "exam",
    speakingReviewTab: "exam",
    lastReportSummary: null
};

function getTabSwitchStorageKey() {
    const n = String(state.candidateName || "guest").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_");
    const c = String(state.candidateClass || "noclass").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_");
    return `vstep_mock_tabswitches_${c}_${n}_${state.testId || "VSTEPTEST01"}`;
}

function loadTabSwitchState() {
    try {
        const raw = localStorage.getItem(getTabSwitchStorageKey());
        if (raw) {
            const parsed = JSON.parse(raw);
            state.tabSwitchCount = parseInt(parsed.count || 0, 10) || 0;
            state.tabSwitchLog = Array.isArray(parsed.log) ? parsed.log : [];
            return;
        }
    } catch (e) {}
    state.tabSwitchCount = 0;
    state.tabSwitchLog = [];
}

function saveTabSwitchState() {
    try {
        localStorage.setItem(getTabSwitchStorageKey(), JSON.stringify({
            count: state.tabSwitchCount,
            log: state.tabSwitchLog.slice(-20)
        }));
    } catch (e) {}
}

function resetTabSwitchState() {
    state.tabSwitchCount = 0;
    state.tabSwitchLog = [];
    try { localStorage.removeItem(getTabSwitchStorageKey()); } catch (e) {}
}

// Accurate real tab-switch detector (ONLY fires when user truly switches to another tab/app)
let integrityListenerBound = false;
function initIntegrityTracker() {
    if (integrityListenerBound) return;
    integrityListenerBound = true;

    let pendingToastOnReturn = false;
    document.addEventListener("visibilitychange", () => {
        const inActiveExam =
            DOM.examScreen &&
            DOM.examScreen.classList.contains("active") &&
            !state.isReviewMode &&
            !state.isTeacher;

        if (!inActiveExam) return;

        if (document.hidden) {
            const now = Date.now();
            if (now - state.lastTabSwitchTs < 2000) return; // debounce rapid flickers
            state.lastTabSwitchTs = now;
            state.tabSwitchCount += 1;
            const d = new Date();
            const ts = `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}:${d.getSeconds().toString().padStart(2, "0")}`;
            state.tabSwitchLog.push(`${ts} (${(state.activeSkill || "exam").toUpperCase()})`);
            saveTabSwitchState();
            pendingToastOnReturn = true;
        } else if (pendingToastOnReturn) {
            pendingToastOnReturn = false;
            showToast(`⚠️ Hệ thống ghi nhận bạn vừa chuyển sang tab khác (lần ${state.tabSwitchCount}). Thông tin này sẽ hiển thị trên Phiếu Báo Kết Quả!`, "error");
        }
    });
}

function applyReviewModeHeaderUI() {
    const revTools = document.getElementById("review-header-tools");
    if (revTools) revTools.style.display = state.isReviewMode ? "flex" : "none";
    if (DOM.btnSubmitExam) DOM.btnSubmitExam.style.display = state.isReviewMode ? "none" : "";
    if (DOM.btnSaveProgress) DOM.btnSaveProgress.style.display = state.isReviewMode ? "none" : "";
    if (DOM.timerCapsule) DOM.timerCapsule.style.display = state.isReviewMode ? "none" : "";
    document.body.classList.toggle("exam-review-mode", Boolean(state.isReviewMode));
}

function closeExamReportModal() {
    const modal = document.getElementById("exam-report-modal");
    if (modal) modal.style.display = "none";
}

function openExamReportModal() {
    const modal = document.getElementById("exam-report-modal");
    if (!modal) return;
    populateExamReportModal();
    modal.style.display = "flex";
}

function populateExamReportModal() {
    const summary = state.lastReportSummary;
    if (!summary) return;

    const setEl = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    setEl("report-student-name", state.candidateName || "Thí sinh");
    setEl("report-student-class", state.candidateClass || "—");
    setEl("report-test-title", state.testData ? state.testData.title : state.testId);
    setEl("report-submit-meta", `${summary.durationText} • ${summary.submitTimeText}`);

    // Integrity section
    const box = document.getElementById("report-integrity-box");
    const titleEl = document.getElementById("report-integrity-title");
    const descEl = document.getElementById("report-integrity-desc");
    const badgeEl = document.getElementById("report-tab-count-badge");
    if (box && titleEl && descEl && badgeEl) {
        box.classList.remove("integrity-clean", "integrity-warn", "integrity-teacher");
        if (state.isTeacher) {
            box.classList.add("integrity-teacher");
            box.querySelector(".vstep-integrity-icon").innerHTML = `<i class="fa-solid fa-crown"></i>`;
            titleEl.textContent = "CHẾ ĐỘ GIÁO VIÊN — MIỄN GIÁM SÁT CHUYỂN TAB";
            descEl.textContent = "Tài khoản Giáo viên đang xem đề và đáp án ở chế độ toàn quyền tự do.";
            badgeEl.textContent = "GV";
        } else if (state.tabSwitchCount === 0) {
            box.classList.add("integrity-clean");
            box.querySelector(".vstep-integrity-icon").innerHTML = `<i class="fa-solid fa-shield-halved"></i>`;
            titleEl.textContent = "TRUNG THỰC 100% — KHÔNG PHÁT HIỆN CHUYỂN TAB";
            descEl.textContent = "Học viên làm bài nghiêm túc, không mở sang tab trình duyệt hoặc ứng dụng khác trong suốt giờ thi.";
            badgeEl.textContent = "0 lần";
        } else {
            box.classList.add("integrity-warn");
            box.querySelector(".vstep-integrity-icon").innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
            titleEl.textContent = `KHÔNG TRUNG THỰC — PHÁT HIỆN CHUYỂN TAB ${state.tabSwitchCount} LẦN`;
            const recentLogs = state.tabSwitchLog.slice(-5).join(" • ");
            descEl.textContent = recentLogs
                ? `Hệ thống ghi nhận học viên rời khỏi màn hình thi sang tab/ứng dụng khác vào các mốc: ${recentLogs}.`
                : `Hệ thống ghi nhận học viên đã rời khỏi màn hình thi sang tab/ứng dụng khác ${state.tabSwitchCount} lần.`;
            badgeEl.textContent = `${state.tabSwitchCount} lần`;
        }
    }

    // Listening
    setEl("report-listening-score", `${summary.listScore}/35`);
    setEl("report-listening-sub", `Quy đổi VSTEP: ${summary.listBand.score10} / 10`);
    const lb = document.getElementById("report-listening-band");
    if (lb) {
        lb.textContent = summary.listBand.badge;
        lb.className = `score-band-pill ${summary.listBand.cls}`;
    }

    // Reading
    setEl("report-reading-score", `${summary.readScore}/40`);
    setEl("report-reading-sub", `Quy đổi VSTEP: ${summary.readBand.score10} / 10`);
    const rb = document.getElementById("report-reading-band");
    if (rb) {
        rb.textContent = summary.readBand.badge;
        rb.className = `score-band-pill ${summary.readBand.cls}`;
    }

    // Speaking
    setEl("report-speaking-score", `${summary.spkRecCount}/3 phần`);
    setEl("report-speaking-sub", summary.spkRecCount > 0 ? "Đã lưu file thu âm & có tab Bài giải" : "Chưa thu âm • Có tab Bài giải B1/B2");

    // Writing (live synced with AI grader if available)
    if (state.writingGraderBundle) {
        updateWritingOverviewCard(state.writingGraderBundle, summary.totalWritingWords, "graded");
    } else if (summary.totalWritingWords < 10) {
        updateWritingOverviewCard(null, summary.totalWritingWords, "empty");
    } else if (window.VstepAIGrader && !state.writingGraderError) {
        updateWritingOverviewCard(null, summary.totalWritingWords, "loading");
    } else {
        updateWritingOverviewCard(null, summary.totalWritingWords, "fallback");
    }
}

// Unified Teacher Account Detection (matches exam_room.js)
function isTeacherAccount(name, className) {
    const n = String(name || "").trim().toLowerCase();
    const c = String(className || "").trim().toUpperCase();
    if (c === "GV") return true;
    if (/^(ptmn|gv|cô nguyệt|co nguyet|phạm thị minh nguyệt|pham thi minh nguyet|giáo viên|giao vien|teacher|miss nguyet)$/i.test(n)) return true;
    if (n.includes("ptmn") || n.includes("cô nguyệt") || n.includes("co nguyet") || n.includes("giáo viên") || n.includes("giao vien") || n.includes("teacher")) return true;
    return false;
}

function applyTeacherModeUI() {
    const isT = Boolean(state.isTeacher);
    document.body.classList.toggle("teacher-mode", isT);

    const quickSolBtn = document.getElementById("btn-teacher-quick-solutions");
    const studentMgmtBtn = document.getElementById("btn-teacher-student-mgmt");
    const examTools = document.getElementById("teacher-exam-tools");
    const resultTools = document.getElementById("teacher-result-tools");
    const examSwitcher = document.getElementById("teacher-test-switcher");
    const resultSwitcher = document.getElementById("teacher-result-test-switcher");

    if (quickSolBtn) quickSolBtn.style.display = isT ? "inline-flex" : "none";
    if (studentMgmtBtn) studentMgmtBtn.style.display = isT ? "inline-flex" : "none";
    if (examTools) examTools.style.display = isT ? "flex" : "none";
    if (resultTools) resultTools.style.display = isT ? "flex" : "none";
    if (examSwitcher && state.testId) examSwitcher.value = state.testId;
    if (resultSwitcher && state.testId) resultSwitcher.value = state.testId;
}

async function teacherSwitchTest(newTestId, stayOnResultScreen = false) {
    if (!state.isTeacher || !VSTEP_TESTS_DATA[newTestId]) return;
    stopListeningAudio();
    stopSpeakingSubTimer();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    const accountId = newTestId.replace("VSTEPTEST", "VSTEP");
    state.testId = newTestId;
    state.candidateCode = newTestId;
    state.candidateAccount = accountId;
    sessionStorage.setItem("unlocked_test_" + newTestId, "true");
    sessionStorage.setItem("unlocked_active_test", newTestId);
    sessionStorage.setItem("unlocked_candidate_account", accountId);

    state.testData = VSTEP_TESTS_DATA[newTestId];
    const cachedAnswers = await VstepDB.getAnswers(newTestId);
    state.answers = cachedAnswers || { listening: {}, reading: {}, writing: {} };
    state.listeningAudioPlayed = {};

    document.getElementById("candidate-acc-val").textContent = state.candidateAccount;
    document.getElementById("candidate-code-val").textContent = state.testId;
    document.getElementById("result-exam-code").textContent = state.testId;
    applyTeacherModeUI();

    if (stayOnResultScreen || state.isReviewMode) {
        await submitExam(true);
    } else {
        loadSkillPart(state.activeSkill || "listening", 1);
    }
    showToast(`Đã chuyển sang ${state.testData.title}!`, "success");
}

// 3. UI Dom Elements Cache
const DOM = {
    // Screens
    lockScreen: document.getElementById("lock-screen"),
    prepScreen: document.getElementById("prep-screen"),
    examScreen: document.getElementById("exam-screen"),
    resultScreen: document.getElementById("result-screen"),
    
    // Lock Screen Elements
    lockStudentName: document.getElementById("lock-student-name"),
    lockStudentClass: document.getElementById("lock-student-class"),
    lockTestId: document.getElementById("lock-test-id"),
    lockPassword: document.getElementById("lock-password"),
    btnToggleLockPwd: document.getElementById("btn-toggle-lock-pwd"),
    lockErrorMsg: document.getElementById("lock-error-msg"),
    lockErrorText: document.getElementById("lock-error-text"),
    btnUnlockExam: document.getElementById("btn-unlock-exam"),
    
    // Screen 1 Elements (Prep)
    candidateAccVal: document.getElementById("candidate-acc-val"),
    webcamPreview: document.getElementById("webcam-preview"),
    snapshotCanvas: document.getElementById("snapshot-canvas"),
    candidateAvatar: document.getElementById("candidate-avatar"),
    btnTakePhoto: document.getElementById("btn-take-photo"),
    cameraOverlay: document.getElementById("camera-overlay"),
    
    btnSamplePlay: document.getElementById("btn-sample-play"),
    sampleProgressBar: document.getElementById("sample-progress-bar"),
    sampleTime: document.getElementById("sample-time"),
    sampleAudio: document.getElementById("sample-audio-element"),
    
    waveformCanvas: document.getElementById("waveform-canvas"),
    btnRecordTest: document.getElementById("btn-record-test"),
    btnPlayTest: document.getElementById("btn-play-test"),
    recordingStatusText: document.getElementById("recording-status-text"),
    micStatusDot: document.querySelector(".recording-dot"),
    waveformContainer: document.querySelector(".waveform-container"),
    
    btnStartExam: document.getElementById("btn-start-exam"),
    btnThemeToggle: document.getElementById("btn-theme-toggle"),
    
    // Screen 2 Elements (Exam)
    examAvatar: document.getElementById("exam-avatar"),
    examCandidateName: document.getElementById("exam-candidate-name"),
    examCandidateClass: document.getElementById("exam-candidate-class"),
    examTimerVal: document.getElementById("exam-timer-val"),
    timerCapsule: document.getElementById("timer-capsule"),
    answeredRatioLbl: document.getElementById("answered-ratio-lbl"),
    btnSubmitExam: document.getElementById("btn-submit-exam"),
    
    // Exam Skill Containers
    listeningArea: document.getElementById("listening-area"),
    readingArea: document.getElementById("reading-area"),
    writingArea: document.getElementById("writing-area"),
    speakingArea: document.getElementById("speaking-area"),
    
    // Skill Specific Contents
    listeningQuestions: document.getElementById("listening-questions-container"),
    listeningPartTitle: document.getElementById("listening-part-title"),
    listeningPartDesc: document.getElementById("listening-part-desc"),
    listeningAudioFilename: document.getElementById("listening-audio-filename"),
    btnListeningPlay: document.getElementById("btn-listening-play"),
    listeningProgressBar: document.getElementById("listening-progress-bar"),
    listeningPlayerTime: document.getElementById("listening-player-time"),
    
    readingPassageContent: document.getElementById("reading-passage-content"),
    readingQuestions: document.getElementById("reading-questions-container"),
    btnHighlightText: document.getElementById("btn-highlight-text"),
    
    writingPartTitle: document.getElementById("writing-part-title"),
    writingPartInstructions: document.getElementById("writing-part-instructions"),
    writingPromptContent: document.getElementById("writing-prompt-content"),
    writingTextarea: document.getElementById("writing-textarea"),
    writingWordCount: document.getElementById("writing-word-count"),
    
    speakingPromptContent: document.getElementById("speaking-prompt-content"),
    speakingStageLabel: document.getElementById("speaking-stage-label"),
    speakingRingTimerVal: document.getElementById("speaking-ring-timer-val"),
    speakingTimerRingProgress: document.getElementById("speaking-timer-ring-progress"),
    speakingWaveformCanvas: document.getElementById("speaking-waveform-canvas"),
    speakingRecordIndicator: document.getElementById("speaking-record-indicator"),
    speakingStatusText: document.getElementById("speaking-status-text"),
    btnSpeakingSkipPrep: document.getElementById("btn-speaking-skip-prep"),
    
    // Bottom navigation
    examFooter: document.getElementById("exam-footer"),
    btnToggleMenu: document.getElementById("btn-toggle-menu"),
    btnSaveProgress: document.getElementById("btn-save-progress"),
    btnNextPart: document.getElementById("btn-next-part"),
    
    // Screen 3 Elements (Results)
    resultAvatar: document.getElementById("result-avatar"),
    resultCandidateClass: document.getElementById("result-candidate-class"),
    scoreListeningVal: document.getElementById("score-listening-val"),
    scoreReadingVal: document.getElementById("score-reading-val"),
    btnRestartExam: document.getElementById("btn-restart-exam"),
    resultDetailsPanel: document.getElementById("result-details-panel"),
    detailsPanelTitle: document.getElementById("details-panel-title"),
    detailsPanelBody: document.getElementById("details-panel-body-content"),
    btnCloseDetails: document.getElementById("btn-close-details")
};

// ==========================================================================
// 4. Initialization & Setup Webcams/Mics
// ==========================================================================
window.addEventListener("DOMContentLoaded", async () => {
    // Pre-fill student name and class if previously saved
    if (DOM.lockStudentName && !DOM.lockStudentName.value) {
        DOM.lockStudentName.value = sessionStorage.getItem("unlocked_student_name") || localStorage.getItem("vstep_student_name") || "";
    }
    if (DOM.lockStudentClass && !DOM.lockStudentClass.value) {
        DOM.lockStudentClass.value = sessionStorage.getItem("unlocked_student_class") || localStorage.getItem("vstep_student_class") || "";
    }

    // Check if there is an unlocked session cached in sessionStorage
    const activeTest = sessionStorage.getItem("unlocked_active_test");
    const activeClass = (sessionStorage.getItem("unlocked_student_class") || "").toUpperCase();
    const banned = ['CB201', 'CB202', 'B220'];
    if (banned.includes(activeClass)) {
        sessionStorage.clear();
    }
    if (!banned.includes(activeClass) && activeTest && sessionStorage.getItem("unlocked_test_" + activeTest) === "true") {
        // Unlock verified
        state.testId = activeTest;
        state.candidateCode = activeTest;
        state.candidateName = sessionStorage.getItem("unlocked_student_name") || "Nguyệt Phạm";
        state.candidateClass = sessionStorage.getItem("unlocked_student_class") || "12A1";
        state.candidateAccount = sessionStorage.getItem("unlocked_candidate_account") || "VSTEP01";
        
        DOM.lockScreen.classList.remove("active");
        DOM.prepScreen.classList.add("active");
        
        // Load data
        await initUnlockedExam();
    } else {
        // Show lock gate
        DOM.lockScreen.classList.add("active");
        DOM.prepScreen.classList.remove("active");
    }
    
    // Attach UI Listeners (such as verification, switching, clicks)
    attachEventListeners();
    attachLockGateListeners();
    initIntegrityTracker();
});

async function initUnlockedExam() {
    // Detect Teacher Freedom Mode
    state.isTeacher = isTeacherAccount(state.candidateName, state.candidateClass);
    state.timerPaused = false;

    // Load test data
    state.testData = VSTEP_TESTS_DATA[state.testId];
    
    // Load cached answers if any
    const cachedAnswers = await VstepDB.getAnswers(state.testId);
    if (cachedAnswers) {
        state.answers = cachedAnswers;
    } else {
        state.answers = {
            listening: {},
            reading: {},
            writing: {}
        };
    }
    
    // Set profile names in UI
    document.getElementById("candidate-name-val").textContent = state.candidateName;
    document.getElementById("candidate-acc-val").textContent = state.candidateAccount;
    document.getElementById("candidate-class-val").textContent = state.candidateClass;
    document.getElementById("candidate-code-val").textContent = state.testId;
    DOM.examCandidateName.textContent = state.candidateName;
    if (DOM.examCandidateClass) DOM.examCandidateClass.textContent = "Lớp: " + state.candidateClass;
    document.getElementById("result-candidate-name").textContent = state.candidateName;
    document.getElementById("result-candidate-class").textContent = state.candidateClass;
    document.getElementById("result-exam-code").textContent = state.testId;
    
    // Reset timer Warning values
    state.listeningAudioPlayed = {};

    // Apply Teacher Mode UI controls
    applyTeacherModeUI();

    // Update Prep screen saved-progress & history panel
    await refreshPrepProgressCard();
    
    // Startup webcam
    initWebcam();
}

// ==========================================================================
// SAVE PROGRESS & CLEAR EXAM HISTORY SYSTEM
// ==========================================================================
function getProgressStorageKey(testId) {
    const tid = testId || state.testId || "VSTEPTEST01";
    const studentKey = normalizeVietnameseName(state.candidateName || "student").replace(/\s+/g, "_") || "student";
    return `vstep_mock_progress_${tid}_${studentKey}`;
}

function readExamProgressSnapshot(testId) {
    try {
        const raw = localStorage.getItem(getProgressStorageKey(testId));
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}

async function collectCurrentProgressStats() {
    const listCount = Object.keys(state.answers.listening || {}).length;
    const readCount = Object.keys(state.answers.reading || {}).length;
    const w1 = (state.answers.writing && state.answers.writing["1"] || "").trim();
    const w2 = (state.answers.writing && state.answers.writing["2"] || "").trim();
    const writeWords =
        (w1 ? w1.split(/\s+/).filter(Boolean).length : 0) +
        (w2 ? w2.split(/\s+/).filter(Boolean).length : 0);
    let spkCount = 0;
    try {
        const blobs = await Promise.all([
            getSavedSpeakingBlob(state.testId, 1),
            getSavedSpeakingBlob(state.testId, 2),
            getSavedSpeakingBlob(state.testId, 3)
        ]);
        blobs.forEach(b => { if (b && b.size > 0) spkCount++; });
    } catch (e) {}
    return { listCount, readCount, writeWords, spkCount };
}

async function saveExamProgressSnapshot(silent = false) {
    try {
        await VstepDB.saveAnswers(state.testId, state.answers);
        const stats = await collectCurrentProgressStats();
        const now = new Date();
        const hhmm = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
        const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
        const snapshot = {
            testId: state.testId,
            activeSkill: state.activeSkill || "listening",
            activePart: state.activePart || 1,
            skillTimeRemaining: { ...state.skillTimeRemaining },
            listeningAudioPlayed: { ...state.listeningAudioPlayed },
            savedAt: Date.now(),
            savedAtText: `${hhmm} - ${dateStr}`,
            savedAtShort: hhmm,
            stats
        };
        localStorage.setItem(getProgressStorageKey(state.testId), JSON.stringify(snapshot));

        const badge = document.getElementById("save-progress-time-badge");
        if (badge) {
            badge.textContent = hhmm;
            badge.style.display = "inline-block";
        }
        if (!silent) {
            showToast(
                `💾 Đã lưu tiến độ lúc ${hhmm} (Nghe ${stats.listCount}/35 • Đọc ${stats.readCount}/40 • Viết ${stats.writeWords} từ • Nói ${stats.spkCount}/3).`,
                "success"
            );
        }
        return snapshot;
    } catch (e) {
        console.error("saveExamProgressSnapshot error:", e);
        if (!silent) showToast("Không thể lưu tiến độ vào bộ nhớ trình duyệt.", "error");
        return null;
    }
}

async function refreshPrepProgressCard() {
    const statusEl = document.getElementById("prep-progress-status");
    const resumeBtn = document.getElementById("btn-resume-progress");
    const clearBtn = document.getElementById("btn-prep-clear-history");
    if (!statusEl) return;

    const snap = readExamProgressSnapshot(state.testId);
    const stats = await collectCurrentProgressStats();
    const hasAnyData = Boolean(
        snap ||
        stats.listCount > 0 ||
        stats.readCount > 0 ||
        stats.writeWords > 0 ||
        stats.spkCount > 0
    );

    if (hasAnyData) {
        const skillNames = {
            listening: "Listening",
            reading: "Reading",
            writing: "Writing",
            speaking: "Speaking"
        };
        const curSkillLbl = snap ? `${skillNames[snap.activeSkill] || "Listening"} Part ${snap.activePart || 1}` : "Listening Part 1";
        const remSecs = snap && snap.skillTimeRemaining ? snap.skillTimeRemaining[snap.activeSkill || "listening"] : null;
        const remTxt = typeof remSecs === "number" ? ` (còn ${formatTimerDigital(remSecs)})` : "";
        const timeMeta = snap && snap.savedAtText ? `Lưu lúc: <strong>${snap.savedAtText}</strong>` : `Đang có dữ liệu bài làm trước đó`;

        statusEl.innerHTML = `
            <div class="prep-progress-meta"><i class="fa-solid fa-bookmark"></i> ${timeMeta}</div>
            <div class="prep-progress-loc">Vị trí: <strong>${curSkillLbl}</strong>${remTxt}</div>
            <div class="prep-progress-chips">
                <span class="prep-progress-chip">Nghe: <strong>${stats.listCount}/35</strong></span>
                <span class="prep-progress-chip">Đọc: <strong>${stats.readCount}/40</strong></span>
                <span class="prep-progress-chip">Viết: <strong>${stats.writeWords} từ</strong></span>
                <span class="prep-progress-chip">Nói: <strong>${stats.spkCount}/3</strong></span>
            </div>
        `;
        if (resumeBtn) resumeBtn.style.display = "inline-flex";
        if (clearBtn) clearBtn.classList.add("has-history");
    } else {
        statusEl.innerHTML = `<span class="prep-progress-empty">Chưa có tiến độ hoặc lịch sử làm bài cho mã đề <strong>${state.testId}</strong>.</span>`;
        if (resumeBtn) resumeBtn.style.display = "none";
        if (clearBtn) clearBtn.classList.remove("has-history");
    }
}

async function clearExamHistoryForCurrentTest({ returnToPrep = false } = {}) {
    const snap = readExamProgressSnapshot(state.testId);
    const stats = await collectCurrentProgressStats();
    const hasAnyData = Boolean(
        snap ||
        stats.listCount > 0 ||
        stats.readCount > 0 ||
        stats.writeWords > 0 ||
        stats.spkCount > 0 ||
        state.tabSwitchCount > 0 ||
        state.isReviewMode
    );

    if (!hasAnyData && !returnToPrep) {
        showToast("Hiện chưa có lịch sử làm bài nào cho đề thi này.", "info");
        return false;
    }

    const ok = confirm(
        `Bạn có chắc chắn muốn XOÁ TOÀN BỘ lịch sử làm bài của mã đề ${state.testId}?\n\n` +
        `• Xoá đáp án Listening, Reading, bài viết Writing\n` +
        `• Xoá toàn bộ bản ghi âm Speaking\n` +
        `• Xoá tiến độ đã lưu & ghi chú nhận xét`
    );
    if (!ok) return false;

    closeExamReportModal();
    stopListeningAudio();
    await finalizeSpeakingRecording();
    stopSpeakingVisualizer();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (state.globalInterval) {
        clearInterval(state.globalInterval);
        state.globalInterval = null;
    }

    await VstepDB.clearAll(state.testId);
    state.speakingRecordingsCache = {};
    try {
        localStorage.removeItem(getProgressStorageKey(state.testId));
        localStorage.removeItem(`vstep_writing_teacher_comment_${state.testId}_t1`);
        localStorage.removeItem(`vstep_writing_teacher_comment_${state.testId}_t2`);
        localStorage.removeItem(`vstep_speaking_self_note_${state.testId}`);
    } catch (e) {}

    state.answers = { listening: {}, reading: {}, writing: {} };
    state.activeSkill = "listening";
    state.activePart = 1;
    state.listeningAudioPlayed = {};
    state.isReviewMode = false;
    state.examStartTime = null;
    state.writingReviewTab = "exam";
    state.speakingReviewTab = "exam";
    state.writingGraderBundle = null;
    state.writingGraderHost = null;
    state.writingGraderError = false;
    state.lastReportSummary = null;
    resetTabSwitchState();

    if (DOM.writingTextarea) {
        DOM.writingTextarea.readOnly = false;
        DOM.writingTextarea.value = "";
    }
    const badge = document.getElementById("save-progress-time-badge");
    if (badge) badge.style.display = "none";

    applyReviewModeHeaderUI();
    document.body.classList.remove("lock-scroll");

    if (returnToPrep) {
        DOM.examScreen.classList.remove("active");
        DOM.resultScreen.classList.remove("active");
        DOM.prepScreen.classList.add("active");
        initWebcam();
    }

    await refreshPrepProgressCard();
    showToast(`🗑️ Đã xoá toàn bộ lịch sử làm bài của mã đề ${state.testId}!`, "success");
    return true;
}

// Webcam start
async function initWebcam() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
        state.webcamStream = stream;
        DOM.webcamPreview.srcObject = stream;
        DOM.webcamPreview.style.display = "block";
        DOM.candidateAvatar.style.display = "none";
        DOM.cameraOverlay.style.display = "flex";
    } catch (e) {
        console.warn("Camera access denied or unavailable:", e);
        DOM.cameraOverlay.innerHTML = "<i class='fa-solid fa-video-slash'></i> <span>Không nhận diện được camera</span>";
        DOM.cameraOverlay.style.display = "flex";
    }
}

function stopWebcam() {
    if (state.webcamStream) {
        state.webcamStream.getTracks().forEach(track => track.stop());
        state.webcamStream = null;
    }
}

// Chụp ảnh thẻ
DOM.btnTakePhoto.addEventListener("click", () => {
    if (state.webcamStream) {
        const video = DOM.webcamPreview;
        const canvas = DOM.snapshotCanvas;
        const context = canvas.getContext("2d");
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL("image/png");
        state.candidatePhoto = dataUrl;
        
        // Show snapshot and replace video
        DOM.candidateAvatar.src = dataUrl;
        DOM.candidateAvatar.style.display = "block";
        DOM.webcamPreview.style.display = "none";
        
        // Update images in other screens
        DOM.examAvatar.src = dataUrl;
        DOM.resultAvatar.src = dataUrl;
        
        showToast("Chụp hình thành công!", "success");
        stopWebcam();
    } else {
        // Fallback placeholder
        showToast("Thiết bị camera không hoạt động.", "error");
    }
});

// Theme switcher
DOM.btnThemeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const icon = DOM.btnThemeToggle.querySelector("i");
    if (document.body.classList.contains("dark-theme")) {
        icon.className = "fa-solid fa-moon";
    } else {
        icon.className = "fa-solid fa-sun";
    }
});

// ==========================================================================
// 5. Sound & Microphone Test (Prep Screen)
// ==========================================================================

// Sample Audio Player
DOM.btnSamplePlay.addEventListener("click", () => {
    const audio = DOM.sampleAudio;
    if (audio.paused) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-pause'></i>";
            }).catch(err => {
                console.error("Audio play error:", err);
                DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-play'></i>";
                showToast("Không thể phát âm thanh mẫu: " + (err.message || "Lỗi tải file"), "error");
            });
        } else {
            DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-pause'></i>";
        }
    } else {
        audio.pause();
        DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-play'></i>";
    }
});

DOM.sampleAudio.addEventListener("timeupdate", () => {
    const audio = DOM.sampleAudio;
    const limit = 20; // Cut at 20 seconds
    
    if (audio.currentTime >= limit) {
        audio.pause();
        audio.currentTime = 0;
        DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-play'></i>";
        DOM.sampleProgressBar.style.width = "0%";
        DOM.sampleTime.textContent = "0:00 / 0:20";
        return;
    }
    
    const progress = (audio.currentTime / limit) * 100;
    DOM.sampleProgressBar.style.width = `${progress}%`;
    DOM.sampleTime.textContent = `${formatTime(audio.currentTime)} / 0:20`;
});

DOM.sampleAudio.addEventListener("ended", () => {
    DOM.btnSamplePlay.innerHTML = "<i class='fa-solid fa-play'></i>";
    DOM.sampleProgressBar.style.width = "0%";
    DOM.sampleTime.textContent = "0:00 / 0:20";
});

// Mic check recording
DOM.btnRecordTest.addEventListener("click", async () => {
    if (state.deviceCheckRecorder && state.deviceCheckRecorder.state === "recording") {
        return; // Already recording
    }
    
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.deviceCheckChunks = [];
        
        // Init visualizer
        setupDeviceVisualizer(stream);
        
        const preferredMime = getSupportedAudioMimeType();
        const mediaRecorder = preferredMime ? new MediaRecorder(stream, { mimeType: preferredMime }) : new MediaRecorder(stream);
        state.deviceCheckRecorder = mediaRecorder;
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
                state.deviceCheckChunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = () => {
            const actualMime =
                (mediaRecorder && mediaRecorder.mimeType) ||
                (state.deviceCheckChunks[0] && state.deviceCheckChunks[0].type) ||
                preferredMime ||
                "audio/webm";
            state.deviceCheckBlob = new Blob(state.deviceCheckChunks, { type: actualMime });
            DOM.btnPlayTest.disabled = false;
            DOM.recordingStatusText.textContent = "Kiểm tra hoàn thành";
            DOM.waveformContainer.classList.remove("active");
            
            // Stop mic track
            stream.getTracks().forEach(track => track.stop());
            stopDeviceVisualizer();
        };
        
        mediaRecorder.start(500);
        DOM.recordingStatusText.textContent = "Đang thu âm (5s)...";
        DOM.waveformContainer.classList.add("active");
        DOM.btnPlayTest.disabled = true;
        
        // Auto stop after 5s
        setTimeout(() => {
            if (mediaRecorder.state === "recording") {
                mediaRecorder.stop();
            }
        }, 5000);
        
    } catch (e) {
        console.error("Microphone access failed:", e);
        showToast("Không tìm thấy Microphone hoặc bị chặn quyền truy cập.", "error");
        DOM.recordingStatusText.textContent = "Mic Lỗi!";
    }
});

DOM.btnPlayTest.addEventListener("click", () => {
    if (state.deviceCheckBlob) {
        const audioUrl = URL.createObjectURL(state.deviceCheckBlob);
        const playAudio = new Audio(audioUrl);
        playAudio.play();
        showToast("Đang phát lại bản thu âm...", "info");
    }
});

function setupDeviceVisualizer(stream) {
    state.deviceAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = state.deviceAudioCtx.createMediaStreamSource(stream);
    state.deviceAnalyser = state.deviceAudioCtx.createAnalyser();
    state.deviceAnalyser.fftSize = 256;
    source.connect(state.deviceAnalyser);
    
    const canvas = DOM.waveformCanvas;
    const ctx = canvas.getContext("2d");
    const bufferLength = state.deviceAnalyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    function draw() {
        if (!state.deviceAnalyser) return;
        requestAnimationFrame(draw);
        
        state.deviceAnalyser.getByteFrequencyData(dataArray);
        
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            barHeight = dataArray[i] / 2;
            
            // HSL violet gradient
            ctx.fillStyle = `hsl(${260 + (i * 2)}, 80%, 50%)`;
            ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            
            x += barWidth + 1;
        }
    }
    
    draw();
}

function stopDeviceVisualizer() {
    state.deviceAnalyser = null;
    if (state.deviceAudioCtx) {
        state.deviceAudioCtx.close();
        state.deviceAudioCtx = null;
    }
}

// ==========================================================================
// 6. Exam Navigation & Screen Transition
// ==========================================================================

// Shared exam launcher (Fresh start OR Resume from saved progress snapshot)
function enterExamPortal({ resumeSnapshot = null } = {}) {
    if (!state.isTeacher && typeof VstepExamRoom !== 'undefined' && !VstepExamRoom.canStudentStartExam('vstep')) {
        alert("⛔ PHÒNG THI VSTEP TỔNG HỢP HIỆN ĐANG ĐÓNG!\n\nVui lòng chờ Giáo viên (Cô Nguyệt) mở phòng để vào làm bài.");
        return;
    }
    stopWebcam();
    stopDeviceVisualizer();
    DOM.sampleAudio.pause();

    if (!state.candidatePhoto) {
        DOM.examAvatar.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%237c3aed'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
        DOM.resultAvatar.src = DOM.examAvatar.src;
    }

    state.isReviewMode = false;
    state.writingReviewTab = "exam";
    state.speakingReviewTab = "exam";
    state.examStartTime = Date.now();
    loadTabSwitchState();
    applyReviewModeHeaderUI();

    if (resumeSnapshot) {
        state.activeSkill = resumeSnapshot.activeSkill || "listening";
        state.activePart = resumeSnapshot.activePart || 1;
        state.listeningAudioPlayed = resumeSnapshot.listeningAudioPlayed ? { ...resumeSnapshot.listeningAudioPlayed } : {};
        const badge = document.getElementById("save-progress-time-badge");
        if (badge && resumeSnapshot.savedAtShort) {
            badge.textContent = resumeSnapshot.savedAtShort;
            badge.style.display = "inline-block";
        }
    } else {
        state.activeSkill = "listening";
        state.activePart = 1;
        state.listeningAudioPlayed = {};
    }

    DOM.prepScreen.classList.remove("active");
    DOM.resultScreen.classList.remove("active");
    DOM.examScreen.classList.add("active");

    initExamTimers(resumeSnapshot ? resumeSnapshot.skillTimeRemaining : null);
    loadSkillPart(state.activeSkill, state.activePart);

    if (resumeSnapshot) {
        showToast(`▶️ Đã khôi phục tiến độ làm bài (${state.activeSkill.toUpperCase()} Part ${state.activePart})!`, "success");
    } else {
        showToast(state.isTeacher ? "👑 Chế độ Giáo viên: Đã mở khóa toàn bộ quyền tự do!" : "Bài thi bắt đầu! Chúc bạn thi tốt.", "info");
    }
}

DOM.btnStartExam.addEventListener("click", () => {
    enterExamPortal({ resumeSnapshot: null });
});

function initExamTimers(restoredRemaining = null) {
    if (state.globalInterval) {
        clearInterval(state.globalInterval);
        state.globalInterval = null;
    }
    // Set timing durations from state (or restore saved remaining seconds)
    for (let skill in state.skillTimers) {
        const savedVal = restoredRemaining && typeof restoredRemaining[skill] === "number" ? restoredRemaining[skill] : null;
        state.skillTimeRemaining[skill] = (savedVal !== null && savedVal > 0) ? savedVal : state.skillTimers[skill];
    }
    updateTimerUI();

    let autoSaveTick = 0;
    
    // Main global countdown interval
    state.globalInterval = setInterval(() => {
        if (state.isTeacher && state.timerPaused) return;
        const skill = state.activeSkill;
        
        // Speaking has automated sub-timers, we only decrement overall speaking time for progress
        if (skill !== "speaking") {
            if (state.skillTimeRemaining[skill] > 0) {
                state.skillTimeRemaining[skill]--;
            }
            
            // Check if active skill has run out of time
            if (state.skillTimeRemaining[skill] <= 0) {
                state.skillTimeRemaining[skill] = 0;
                if (!state.isTeacher) {
                    handleSkillTimeout(skill);
                }
            }
        } else {
            // Overall speaking timer decrement
            if (state.skillTimeRemaining[skill] > 0) {
                state.skillTimeRemaining[skill]--;
            }
        }
        
        // Update timer UI capsule
        updateTimerUI();

        // Silent auto-save progress every 30 seconds while actively taking the exam
        autoSaveTick++;
        if (autoSaveTick % 30 === 0 && !state.isReviewMode) {
            saveExamProgressSnapshot(true);
        }
    }, 1000);
}

function handleSkillTimeout(skill) {
    showToast(`Hết thời gian làm bài kỹ năng ${skill.toUpperCase()}! Hệ thống tự động chuyển kỹ năng.`, "error");
    
    // Auto save answers
    VstepDB.saveAnswers(state.testId, state.answers);
    
    if (skill === "listening") {
        state.activeSkill = "reading";
        state.activePart = 1;
    } else if (skill === "reading") {
        state.activeSkill = "writing";
        state.activePart = 1;
    } else if (skill === "writing") {
        state.activeSkill = "speaking";
        state.activePart = 1;
    } else if (skill === "speaking") {
        submitExam();
        return;
    }
    
    loadSkillPart(state.activeSkill, state.activePart);
}

function updateTimerUI() {
    const active = state.activeSkill;
    const seconds = state.skillTimeRemaining[active];
    
    // Format mm:ss or hh:mm:ss
    DOM.examTimerVal.textContent = formatTimerDigital(seconds);
    
    // Red warn styling below 5 minutes (300 seconds)
    if (seconds < 300) {
        DOM.timerCapsule.classList.add("time-warning");
    } else {
        DOM.timerCapsule.classList.remove("time-warning");
    }
}

function formatTimerDigital(totalSecs) {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    
    const mStr = m.toString().padStart(2, "0");
    const sStr = s.toString().padStart(2, "0");
    
    if (h > 0) {
        return `${h}:${mStr}:${sStr}`;
    }
    return `${mStr}:${sStr}`;
}

// Load specific skill and part contents
function loadSkillPart(skill, part) {
    // Ensure Next Part button is visible when entering skills
    if (DOM.btnNextPart) {
        DOM.btnNextPart.style.display = "";
    }
    // Stop any listening audio playing & finalize active speaking recording BEFORE changing activeSkill/activePart
    stopListeningAudio();
    stopSpeakingSubTimer();

    // 1. Reset active visual indicators on skill areas
    document.querySelectorAll(".skill-area").forEach(area => area.classList.remove("active"));
    
    state.activeSkill = skill;
    state.activePart = part;
    
    // Toggle body scroll locking for split layout screens (reading, writing exam view)
    if (skill === "reading" || (skill === "writing" && (!state.isReviewMode || state.writingReviewTab === "exam"))) {
        document.body.classList.add("lock-scroll");
    } else {
        document.body.classList.remove("lock-scroll");
    }
    
    // Update active UI container
    if (skill === "listening") {
        DOM.listeningArea.classList.add("active");
        renderListeningPart(part);
    } else if (skill === "reading") {
        DOM.readingArea.classList.add("active");
        renderReadingPart(part);
    } else if (skill === "writing") {
        DOM.writingArea.classList.add("active");
        renderWritingPart(part);
    } else if (skill === "speaking") {
        DOM.speakingArea.classList.add("active");
        renderSpeakingPart(part);
    }
    
    // Update bottom nav active pills styling
    updateBottomNavPills();
    
    // Update overall progress ratio label
    updateProgressRatioLabel();
    
    // Reset page scroll position
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Progress label generator
function updateProgressRatioLabel() {
    if (!DOM.answeredRatioLbl) return;
    const skill = state.activeSkill || "listening";
    let answered = 0;
    let total = 0;
    
    if (skill === "listening") {
        total = 35;
        answered = Object.keys(state.answers.listening || {}).length;
        DOM.answeredRatioLbl.textContent = `Đã trả lời: ${answered}/${total}`;
    } else if (skill === "reading") {
        total = 40;
        answered = Object.keys(state.answers.reading || {}).length;
        DOM.answeredRatioLbl.textContent = `Đã trả lời: ${answered}/${total}`;
    } else if (skill === "writing") {
        total = 2;
        if (state.answers.writing && state.answers.writing["1"]) answered++;
        if (state.answers.writing && state.answers.writing["2"]) answered++;
        DOM.answeredRatioLbl.textContent = `Đã trả lời: ${answered}/${total}`;
    } else if (skill === "speaking") {
        total = 3;
        let countSpeak = 0;
        Promise.all([
            getSavedSpeakingBlob(state.testId, 1),
            getSavedSpeakingBlob(state.testId, 2),
            getSavedSpeakingBlob(state.testId, 3)
        ]).then(blobs => {
            blobs.forEach(b => { if (b && b.size > 0) countSpeak++; });
            DOM.answeredRatioLbl.textContent = `Đã trả lời: ${countSpeak}/${total}`;
        }).catch(() => {
            DOM.answeredRatioLbl.textContent = `Đã trả lời: 0/${total}`;
        });
    }
}

// ==========================================================================// 7. Listening Skill Controller
// ==========================================================================
function renderListeningPart(partId) {
    const partData = state.testData.listening.find(p => p.partId === partId);
    if (!partData) return;

    const freeAudio = state.isTeacher || state.isReviewMode;

    // Show inline Listening review banner when in Review Mode
    const lBanner = document.getElementById("listening-review-banner");
    if (lBanner) {
        if (state.isReviewMode) {
            let pCorrect = 0, totalCorrect = 0, totalAnswered = 0;
            partData.questions.forEach(q => {
                if (state.answers.listening[q.id] === q.correctAnswer) pCorrect++;
            });
            state.testData.listening.forEach(p => {
                p.questions.forEach(q => {
                    if (state.answers.listening[q.id]) totalAnswered++;
                    if (state.answers.listening[q.id] === q.correctAnswer) totalCorrect++;
                });
            });
            const band = getVstepBandInfo(totalCorrect, 35, totalAnswered);
            lBanner.style.display = "flex";
            lBanner.innerHTML = `
                <div class="irb-left">
                    <span class="irb-pill pill-violet"><i class="fa-solid fa-headphones"></i> ĐỐI CHIẾU LISTENING</span>
                    <span>Part ${partId}: <strong>${pCorrect}/${partData.questions.length}</strong> câu đúng</span>
                    <span>•</span>
                    <span>Tổng Nghe: <strong>${totalCorrect}/35</strong> (${band.score10}/10 — ${band.badge})</span>
                </div>
                <div class="irb-right">
                    <span class="irb-hint"><i class="fa-solid fa-volume-high"></i> Đã mở khóa nghe lại &amp; tua Audio + Transcript từng câu</span>
                </div>
            `;
        } else {
            lBanner.style.display = "none";
        }
    }
    
    DOM.listeningPartTitle.textContent = `${state.testData.title.toUpperCase()} - ${partData.title.toUpperCase()}`;
    DOM.listeningPartDesc.textContent = partData.instructions;
    
    const topPlayerCard = document.querySelector(".listening-player-card");
    const hasSplitAudios = partData.audioFiles && partData.audioFiles.length > 0;
    
    DOM.listeningQuestions.innerHTML = "";
    
    if (hasSplitAudios) {
        topPlayerCard.style.display = "none";
        
        // Render grouped by conversation
        partData.audioFiles.forEach((audioInfo, index) => {
            const nextAudioInfo = partData.audioFiles[index + 1];
            const endQ = nextAudioInfo ? nextAudioInfo.qStart : 999;
            
            const groupQuestions = partData.questions.filter(q => q.id >= audioInfo.qStart && q.id < endQ);
            
            const groupCard = document.createElement("div");
            groupCard.className = "conversation-group-card";
            groupCard.style.cssText = "background: white; border-radius: 16px; padding: 24px; margin-bottom: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid var(--border-color);";
            
            const audioId = audioInfo.id;
            const isPlayed = !freeAudio && state.listeningAudioPlayed[audioId];
            
            const inlinePlayer = document.createElement("div");
            inlinePlayer.className = "listening-player-card inline-player-card";
            inlinePlayer.style.cssText = "margin-bottom: 20px; box-shadow: none; border: 1px solid var(--color-blue); background: rgba(59, 130, 246, 0.05);";
            inlinePlayer.innerHTML = `
                <div style="display: flex; width: 100%; align-items: center; gap: 16px;">
                    <button class="listening-play-btn btn-listening-play-multi ripple" data-audio-id="${audioId}" data-url="${audioInfo.url}" ${isPlayed ? "disabled" : ""}>
                        <i class="fa-solid ${isPlayed ? "fa-lock" : "fa-play"}"></i>
                    </button>
                    <div class="listening-player-info">
                        <div class="listening-player-title" style="font-weight: 700; color: var(--color-blue);">${audioInfo.title}</div>
                        <div class="listening-player-timeline ${freeAudio ? "teacher-seekable-timeline" : ""}" data-audio-id="${audioId}" title="${freeAudio ? "Bấm để tua nhanh đến vị trí bất kỳ" : ""}">
                            <div class="listening-multi-progress-bar" data-audio-id="${audioId}" style="width: ${isPlayed ? "100%" : "0%"}"></div>
                        </div>
                    </div>
                    <span class="listening-player-time listening-multi-player-time" data-audio-id="${audioId}">${isPlayed ? "Đã khóa" : "0:00"}</span>
                </div>
                <div class="listening-compliance-warning ${freeAudio ? "teacher-audio-notice" : ""}" style="margin-top: 10px; width: 100%;">
                    <i class="fa-solid ${state.isReviewMode ? "fa-circle-check" : (state.isTeacher ? "fa-crown" : "fa-triangle-exclamation")}"></i>
                    <span>${state.isReviewMode ? "Chế độ đối chiếu: Tự do phát/tạm dừng, tua trên thanh tiến trình để kiểm tra lại đáp án." : (state.isTeacher ? "Chế độ Giáo viên: Tự do Phát/Tạm dừng, bấm lên thanh thời gian để tua nhanh và nghe lại không giới hạn." : "* Nhấn Play để bắt đầu bài nghe. Thí sinh chỉ được nghe một lần.")}</span>
                </div>
            `;
            groupCard.appendChild(inlinePlayer);
            
            groupQuestions.forEach(q => {
                const qBox = createQuestionDOM(q, { isGroupedPart: true });
                groupCard.appendChild(qBox);
            });

            // In Review Mode for Part 2 & Part 3: append ONE shared Full Transcript + Vietnamese Translation right after the group's questions
            if (state.isReviewMode && groupQuestions.length > 0) {
                const sharedDom = buildSharedGroupTranscriptDOM(audioInfo, groupQuestions);
                if (sharedDom) groupCard.appendChild(sharedDom);
            }
            
            DOM.listeningQuestions.appendChild(groupCard);
        });
        
        document.querySelectorAll(".btn-listening-play-multi").forEach(btn => {
            btn.addEventListener("click", () => {
                const audioId = btn.dataset.audioId;
                const url = btn.dataset.url;
                if (!freeAudio && state.listeningAudioPlayed[audioId]) {
                    showToast("Bạn đã nghe bài này rồi. Thí sinh chỉ được nghe 1 lần.", "warning");
                    return;
                }

                // Toggle pause/play when freeAudio is enabled (Teacher or Review Mode)
                if (freeAudio && state.activeListeningAudios[audioId] && !state.activeListeningAudios[audioId].paused) {
                    state.activeListeningAudios[audioId].pause();
                    btn.innerHTML = "<i class='fa-solid fa-play'></i>";
                    return;
                }
                
                for (let k in state.activeListeningAudios) {
                    if (k !== audioId && state.activeListeningAudios[k]) {
                        state.activeListeningAudios[k].pause();
                        const otherBtn = document.querySelector(`.btn-listening-play-multi[data-audio-id="${k}"]`);
                        if (otherBtn && freeAudio) otherBtn.innerHTML = "<i class='fa-solid fa-play'></i>";
                    }
                }
                
                if (!state.activeListeningAudios[audioId]) {
                    const aud = new Audio(encodeURI(url));
                    state.activeListeningAudios[audioId] = aud;
                    
                    const progressBar = document.querySelector(`.listening-multi-progress-bar[data-audio-id="${audioId}"]`);
                    const timeSpan = document.querySelector(`.listening-multi-player-time[data-audio-id="${audioId}"]`);
                    
                    aud.addEventListener("timeupdate", () => {
                        if (aud.duration) {
                            const pct = (aud.currentTime / aud.duration) * 100;
                            if (progressBar) progressBar.style.width = `${pct}%`;
                            if (timeSpan) timeSpan.textContent = formatAudioTime(aud.currentTime) + " / " + formatAudioTime(aud.duration);
                        }
                    });
                    
                    aud.addEventListener("ended", () => {
                        if (freeAudio) {
                            btn.innerHTML = "<i class='fa-solid fa-rotate-right'></i>";
                            showToast("Đã phát hết đoạn audio (có thể bấm nghe lại bất cứ lúc nào).", "info");
                        } else {
                            state.listeningAudioPlayed[audioId] = true;
                            btn.disabled = true;
                            btn.innerHTML = "<i class='fa-solid fa-lock'></i>";
                            if (timeSpan) timeSpan.textContent = "Đã khóa";
                            showToast("Đã nghe xong đoạn hội thoại.", "info");
                        }
                    });
                }
                
                state.activeListeningAudios[audioId].play().then(() => {
                    btn.innerHTML = freeAudio ? "<i class='fa-solid fa-pause'></i>" : "<i class='fa-solid fa-volume-high'></i>";
                    if (!freeAudio) showToast("Bắt đầu phát Audio...", "info");
                }).catch(err => {
                    showToast("Không thể phát audio: " + err.message, "error");
                });
            });
        });

        // Seekable timeline click for multi-player in Teacher / Review Mode
        if (freeAudio) {
            document.querySelectorAll(".teacher-seekable-timeline[data-audio-id]").forEach(tl => {
                tl.addEventListener("click", (e) => {
                    const audioId = tl.dataset.audioId;
                    const aud = state.activeListeningAudios[audioId];
                    if (aud && aud.duration) {
                        const rect = tl.getBoundingClientRect();
                        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                        aud.currentTime = ratio * aud.duration;
                    } else {
                        showToast("Hãy bấm Play trước rồi bấm lên thanh tiến trình để tua.", "info");
                    }
                });
            });
        }
        
    } else {
        topPlayerCard.style.display = "";
        const singlePlayer = document.getElementById("listening-single-player");
        const multiPlayer = document.getElementById("listening-multi-player");
        if (singlePlayer) singlePlayer.style.display = "flex";
        if (multiPlayer) multiPlayer.style.display = "none";
        
        DOM.listeningAudioFilename.textContent = partData.audioUrl.substring(partData.audioUrl.lastIndexOf('/') + 1);
        
        const playBtn = DOM.btnListeningPlay;
        playBtn.innerHTML = "<i class='fa-solid fa-play'></i>";
        DOM.listeningProgressBar.style.width = "0%";
        DOM.listeningPlayerTime.textContent = "0:00";

        const topTimeline = topPlayerCard.querySelector(".listening-player-timeline");
        const topWarn = topPlayerCard.querySelector(".listening-compliance-warning");
        if (topTimeline) {
            topTimeline.classList.toggle("teacher-seekable-timeline", freeAudio);
            topTimeline.title = freeAudio ? "Bấm để tua nhanh đến vị trí bất kỳ" : "";
        }
        if (topWarn) {
            topWarn.classList.toggle("teacher-audio-notice", freeAudio);
            topWarn.innerHTML = state.isReviewMode
                ? `<i class="fa-solid fa-circle-check"></i><span>Chế độ đối chiếu: Tự do phát/tạm dừng, bấm lên thanh thời gian để tua nhanh và nghe lại không giới hạn.</span>`
                : (state.isTeacher
                    ? `<i class="fa-solid fa-crown"></i><span>Chế độ Giáo viên: Tự do Phát/Tạm dừng, bấm lên thanh thời gian để tua nhanh và nghe lại không giới hạn.</span>`
                    : `<i class="fa-solid fa-triangle-exclamation"></i><span>* Nhấn Play để bắt đầu bài nghe. Khi đã bắt đầu, không thể tạm dừng. Thí sinh chỉ được nghe một lần.</span>`);
        }
        
        if (!freeAudio && state.listeningAudioPlayed[partId]) {
            playBtn.disabled = true;
            playBtn.innerHTML = "<i class='fa-solid fa-lock'></i>";
        } else {
            playBtn.disabled = false;
        }
        
        partData.questions.forEach(q => {
            const qBox = createQuestionDOM(q);
            DOM.listeningQuestions.appendChild(qBox);
        });
    }
}

function createQuestionDOM(q, opts = {}) {
    const isGroupedPart = Boolean(opts.isGroupedPart);
    const qBox = document.createElement("div");
    const savedAns = state.answers.listening[q.id];
    const isCorrect = savedAns === q.correctAnswer;

    qBox.className = state.isReviewMode
        ? `question-item-box inline-review-q ${isCorrect ? "q-review-correct" : "q-review-wrong"}`
        : "question-item-box";
    qBox.id = fLabel(`listening_q_${q.id}`);
    
    const qHeader = document.createElement("div");
    qHeader.className = "question-header-row";
    if (state.isReviewMode) {
        qHeader.innerHTML = `
            <div class="inline-q-head-flex">
                <div><strong>Question ${q.id}:</strong> ${q.question}</div>
                <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                    <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i> ${isCorrect ? "Đúng" : (savedAns ? "Sai" : "Bỏ trống")}
                </span>
            </div>
        `;
    } else {
        qHeader.innerHTML = `<strong>Question ${q.id}:</strong> ${q.question}`;
    }
    qBox.appendChild(qHeader);
    
    const optionsList = document.createElement("div");
    optionsList.className = "question-options-list";
    
    q.options.forEach((optText, index) => {
        const letter = String.fromCharCode(65 + index);
        const optionItem = document.createElement("div");
        optionItem.className = "option-choice-item";
        
        let badgeHtml = "";
        if (state.isReviewMode) {
            optionItem.classList.add("review-locked-opt");
            if (letter === q.correctAnswer) {
                optionItem.classList.add("opt-review-correct");
                badgeHtml = `<span class="opt-tag tag-key"><i class="fa-solid fa-check"></i> Đáp án đúng</span>`;
            } else if (savedAns === letter && letter !== q.correctAnswer) {
                optionItem.classList.add("opt-review-wrong");
                badgeHtml = `<span class="opt-tag tag-wrong"><i class="fa-solid fa-xmark"></i> Bạn chọn</span>`;
            }
        } else if (savedAns === letter) {
            optionItem.classList.add("selected");
        }
        
        optionItem.innerHTML = `
            <input type="radio" name="listening_opt_${q.id}" class="option-radio" value="${letter}" ${savedAns === letter ? "checked" : ""} ${state.isReviewMode ? "disabled" : ""}>
            <span style="flex:1;"><strong>${letter}.</strong> ${optText}</span>
            ${badgeHtml}
        `;
        
        if (!state.isReviewMode) {
            optionItem.addEventListener("click", () => {
                const radio = optionItem.querySelector("input[type='radio']");
                radio.checked = true;
                document.querySelectorAll(`input[name="listening_opt_${q.id}"]`).forEach(r => {
                    r.closest(".option-choice-item").classList.remove("selected");
                });
                optionItem.classList.add("selected");
                state.answers.listening[q.id] = letter;
                updateBottomNavPills();
                updateProgressRatioLabel();
            });
        }
        
        optionsList.appendChild(optionItem);
    });
    
    qBox.appendChild(optionsList);

    // Inline Question Translation + Evidence right on the exam question!
    // Part 2 & Part 3 (grouped): show concise per-question evidence quote here; 1 shared Full Transcript sits at the bottom of the Conversation/Talk card.
    // Part 1 (independent): show full short Transcript & Vietnamese translation right under each question.
    if (state.isReviewMode) {
        const revExtras = document.createElement("div");
        revExtras.className = "inline-listening-extras";
        if (isGroupedPart) {
            revExtras.innerHTML = `
                ${q.translation ? `
                <div class="lr-translation-block" style="margin-top:12px;">
                    <div class="lr-block-tag tag-blue"><i class="fa-solid fa-language"></i> Bản Dịch Câu Hỏi</div>
                    <p>Câu ${q.id}. ${q.translation}</p>
                </div>` : ""}
                ${buildQuestionEvidenceOnlyHTML(q)}
            `;
        } else {
            revExtras.innerHTML = `
                ${q.translation ? `
                <div class="lr-translation-block" style="margin-top:12px;">
                    <div class="lr-block-tag tag-blue"><i class="fa-solid fa-language"></i> Bản Dịch Câu Hỏi</div>
                    <p>Câu ${q.id}. ${q.translation}</p>
                </div>` : ""}
                <div class="lr-transcript-panel" style="margin-top:8px;">
                    <button type="button" class="lr-transcript-toggle" onclick="toggleResultTranscript(${q.id}, this)">
                        <i class="fa-solid fa-file-lines"></i>
                        <span>Xem Transcript &amp; Dẫn chứng từ audio (Câu ${q.id})</span>
                        <i class="fa-solid fa-chevron-down lr-chev"></i>
                    </button>
                    <div id="transcript-box-${q.id}" class="lr-transcript-body" style="display:none;">
                        <div class="lr-transcript-legend">
                            <span><i class="fa-solid fa-headphones"></i> Transcript &amp; Dẫn chứng:</span>
                            <span class="legend-pill"><i class="fa-solid fa-highlighter"></i> Phần in đậm tô vàng = Chứa đáp án</span>
                        </div>
                        <div class="lr-transcript-en">${formatListeningTranscriptHTML(q.transcript, q.id)}</div>
                        ${q.transcriptTranslation ? `
                        <div class="lr-transcript-vi-box">
                            <div class="lr-block-tag tag-emerald"><i class="fa-solid fa-earth-asia"></i> Bản dịch tiếng Việt</div>
                            <div class="lr-transcript-vi-text">${formatListeningTranslationHTML(q.transcriptTranslation, q.transcript, q.id)}</div>
                        </div>` : ""}
                    </div>
                </div>
            `;
        }
        qBox.appendChild(revExtras);
    }

    return qBox;
}

// 8. Reading Skill Controller
// ==========================================================================
function renderReadingPart(partId) {
    const partData = state.testData.reading.parts.find(p => p.partId === partId);
    if (!partData) return;

    // Update inline Reading review score pill in pane header
    const rPill = document.getElementById("reading-review-header-score");
    if (rPill) {
        if (state.isReviewMode) {
            let pCorrect = 0, totalCorrect = 0, totalAnswered = 0;
            partData.questions.forEach(q => {
                if (state.answers.reading[q.id] === q.correctAnswer) pCorrect++;
            });
            state.testData.reading.parts.forEach(p => {
                p.questions.forEach(q => {
                    if (state.answers.reading[q.id]) totalAnswered++;
                    if (state.answers.reading[q.id] === q.correctAnswer) totalCorrect++;
                });
            });
            const band = getVstepBandInfo(totalCorrect, 40, totalAnswered);
            rPill.style.display = "inline-flex";
            rPill.innerHTML = `Passage ${partId}: <strong>${pCorrect}/${partData.questions.length}</strong> • Tổng Đọc: <strong>${totalCorrect}/40</strong> (${band.score10}/10)`;
        } else {
            rPill.style.display = "none";
        }
    }
    
    // Render passage (with clickable highlighted evidence spans in Review Mode!)
    if (state.isReviewMode) {
        const legendBar = `
            <div class="rd-passage-legend">
                <span><i class="fa-solid fa-highlighter"></i> <strong>Đang bật chế độ đối chiếu:</strong> Các câu tô vàng kèm số <span class="ev-badge">(1)</span>…<span class="ev-badge">(10)</span> là dẫn chứng đáp án.</span>
                <span class="rd-legend-tip">Bấm vào số để nhảy tới câu hỏi tương ứng!</span>
            </div>
        `;
        DOM.readingPassageContent.innerHTML = legendBar + highlightReadingPassageWithEvidence(partData.passage, partData);
    } else {
        DOM.readingPassageContent.innerHTML = partData.passage;
    }
    
    // Render questions
    DOM.readingQuestions.innerHTML = "";
    partData.questions.forEach(q => {
        const qBox = document.createElement("div");
        const savedAns = state.answers.reading[q.id];
        const isCorrect = savedAns === q.correctAnswer;

        qBox.className = state.isReviewMode
            ? `question-item-box inline-review-q ${isCorrect ? "q-review-correct" : "q-review-wrong"}`
            : "question-item-box";
        qBox.id = fLabel(`reading_q_${q.id}`);
        
        // Question title
        const qHeader = document.createElement("div");
        qHeader.className = "question-header-row";
        if (state.isReviewMode) {
            qHeader.innerHTML = `
                <div class="inline-q-head-flex">
                    <div><strong>Question ${q.id}:</strong> ${q.question}</div>
                    <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                        <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i> ${isCorrect ? "Đúng" : (savedAns ? "Sai" : "Bỏ trống")}
                    </span>
                </div>
            `;
        } else {
            qHeader.innerHTML = `<strong>Question ${q.id}:</strong> ${q.question}`;
        }
        qBox.appendChild(qHeader);
        
        // Options container
        const optionsList = document.createElement("div");
        optionsList.className = "question-options-list";
        
        q.options.forEach((optText, index) => {
            const letter = String.fromCharCode(65 + index); // A, B, C, D
            const optionItem = document.createElement("div");
            optionItem.className = "option-choice-item";
            
            let badgeHtml = "";
            if (state.isReviewMode) {
                optionItem.classList.add("review-locked-opt");
                if (letter === q.correctAnswer) {
                    optionItem.classList.add("opt-review-correct");
                    badgeHtml = `<span class="opt-tag tag-key"><i class="fa-solid fa-check"></i> Đáp án đúng</span>`;
                } else if (savedAns === letter && letter !== q.correctAnswer) {
                    optionItem.classList.add("opt-review-wrong");
                    badgeHtml = `<span class="opt-tag tag-wrong"><i class="fa-solid fa-xmark"></i> Bạn chọn</span>`;
                }
            } else if (savedAns === letter) {
                optionItem.classList.add("selected");
            }
            
            optionItem.innerHTML = `
                <input type="radio" name="reading_opt_${q.id}" class="option-radio" value="${letter}" ${savedAns === letter ? "checked" : ""} ${state.isReviewMode ? "disabled" : ""}>
                <span style="flex:1;"><strong>${letter}.</strong> ${optText}</span>
                ${badgeHtml}
            `;
            
            if (!state.isReviewMode) {
                optionItem.addEventListener("click", () => {
                    optionItem.querySelector("input").checked = true;
                    optionItem.parentNode.querySelectorAll(".option-choice-item").forEach(item => item.classList.remove("selected"));
                    optionItem.classList.add("selected");
                    
                    // save answer
                    state.answers.reading[q.id] = letter;
                    updateBottomNavPills();
                    updateProgressRatioLabel();
                });
            }
            
            optionsList.appendChild(optionItem);
        });
        
        qBox.appendChild(optionsList);

        // In Review Mode: attach detailed Reading Explanation + Clickable Evidence Quote + Translation
        if (state.isReviewMode) {
            const reviewDetail = document.createElement("div");
            reviewDetail.className = "rd-review-detail-wrap";
            reviewDetail.innerHTML = buildReadingQuestionReviewHTML(q);
            qBox.appendChild(reviewDetail);
        }

        DOM.readingQuestions.appendChild(qBox);
    });
}

// Highlight all 10 Reading question evidence spans directly inside the Passage HTML
function highlightReadingPassageWithEvidence(rawHtml, partData) {
    let pHtml = String(rawHtml || "");
    const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const htmlKeywords = new Set(["span", "class", "strong", "style", "mark", "font", "passage", "subheading", "target", "word", "cbt", "badge"]);

    const safeReplaceFirst = (html, regex, qNum) => {
        let didReplace = false;
        const out = html.replace(regex, (match, g1, offset, fullStr) => {
            if (didReplace) return match;
            const before = fullStr.slice(0, offset);
            if (before.lastIndexOf("<") > before.lastIndexOf(">")) return match;
            didReplace = true;
            return `<span class="cbt-ev-hl" id="passage-ev-${qNum}" onclick="jumpToReadingQuestion(${qNum})" title="Dẫn chứng Câu ${qNum} — Bấm để nhảy tới Câu ${qNum}"><span class="ev-badge">(${qNum})</span> ${g1}</span>`;
        });
        return { html: out, replaced: didReplace };
    };

    (partData.questions || []).forEach(q => {
        const qNum = q.id;
        const ql = (q.question || "").toLowerCase();
        let replaced = false;

        // 1. Sentence insertion marker [A], [B], [C], [D]
        if (ql.includes("in which space") || ql.includes("which space") || ql.includes("where in the passage") || ql.includes("square")) {
            const markerRegex = new RegExp(`(<strong>\\[${escapeRegExp(q.correctAnswer)}\\]<\\/strong>|\\[${escapeRegExp(q.correctAnswer)}\\])`, "i");
            const res = safeReplaceFirst(pHtml, markerRegex, qNum);
            if (res.replaced) { pHtml = res.html; replaced = true; }
        }

        // 2. Vocabulary or Reference target word
        if (!replaced) {
            const mWord = (q.question || "").match(/(?:word|phrase)\s*['"“‘]([^'"”’]+)['"”’]/i)
                || (q.question || "").match(/word\s+['"“‘]?([A-Za-z\-]+)['"”’]?\s+(?:in\s+paragraph|is\s+closest|could\s+be|refers|mean)/i);
            if (mWord && mWord[1]) {
                const target = mWord[1].trim();
                if (target.length >= 2 && !htmlKeywords.has(target.toLowerCase())) {
                    const mPara = (q.question || "").match(/paragraph\s+(\d+)/i);
                    const wordPattern = new RegExp(`((?:<strong>|<b>)?\\b${escapeRegExp(target)}(?:s|es|ed|ing)?\\b(?:<\\/strong>|<\\/b>)?)`, "i");
                    if (mPara) {
                        const targetParaNum = parseInt(mPara[1], 10);
                        let realParaCounter = 0;
                        pHtml = pHtml.replace(/<p(\s+[^>]*)?>([\s\S]*?)<\/p>/gi, (fullMatch, attrs, inner) => {
                            realParaCounter++;
                            if (!replaced && realParaCounter === targetParaNum) {
                                const res = safeReplaceFirst(inner, wordPattern, qNum);
                                if (res.replaced) {
                                    replaced = true;
                                    return `<p${attrs || ""}>${res.html}</p>`;
                                }
                            }
                            return fullMatch;
                        });
                    }
                    if (!replaced) {
                        const res = safeReplaceFirst(pHtml, wordPattern, qNum);
                        if (res.replaced) { pHtml = res.html; replaced = true; }
                    }
                }
            }
        }

        // 3. Evidence sentence / clause from q.evidence (multi-length flexible matcher)
        if (!replaced && q.evidence) {
            const evClean = q.evidence.replace(/\[(?:Paragraph|Đoạn)\s*\d+\]/gi, "").replace(/^["“”']+|["“”']+$/g, "").trim();
            const segs = evClean.split(/\s*\.\.\.\s*/).map(s => s.trim()).filter(s => s.length >= 12);
            for (const seg of segs) {
                if (replaced) break;
                const words = seg.match(/[A-Za-z0-9]+/g) || [];
                const tryWindows = [
                    words.slice(0, Math.min(words.length, 14)),
                    words.slice(0, Math.min(words.length, 8)),
                    words.slice(0, Math.min(words.length, 5)),
                    words.length > 7 ? words.slice(3, Math.min(words.length, 9)) : []
                ];
                for (const sliceWords of tryWindows) {
                    if (replaced || sliceWords.length < 4) continue;
                    const flexPatternStr = sliceWords.map(w => escapeRegExp(w)).join("(?:\\s|<[^>]+>|&nbsp;|[^A-Za-z0-9<]){1,24}");
                    try {
                        const flexRegex = new RegExp(`(${flexPatternStr}[^.<]*\\.?)`, "i");
                        const res = safeReplaceFirst(pHtml, flexRegex, qNum);
                        if (res.replaced) { pHtml = res.html; replaced = true; }
                    } catch (e) {}
                }
            }
        }
    });

    return pHtml;
}

// Build complete Reading explanation + clickable evidence + options translation card under each question
function buildReadingQuestionReviewHTML(q) {
    const qNum = q.id;
    const cleanEvEn = (q.evidence || "").replace(/\[(?:Paragraph|Đoạn)\s*\d+\]/gi, "").trim();
    const paraTagMatch = (q.evidence || "").match(/\[(?:Paragraph|Đoạn)\s*(\d+)\]/i);
    const paraLabel = paraTagMatch ? `Đoạn ${paraTagMatch[1]} • Vị trí (${qNum})` : `Vị trí (${qNum})`;

    const qTypeHtml = q.questionType
        ? `<div class="rd-qtype-badge"><i class="fa-solid fa-tag"></i> ${escapeHtmlSafe(q.questionType)}</div>`
        : "";

    const qViHtml = q.questionVi
        ? `<div class="rd-q-vi"><strong><i class="fa-solid fa-language"></i> Dịch câu hỏi:</strong> ${escapeHtmlSafe(q.questionVi)}</div>`
        : "";

    const evBoxHtml = cleanEvEn ? `
        <div class="rd-ev-quote-card" onclick="scrollToReadingEvidence(${qNum})" title="Bấm để cuộn và làm nổi bật dẫn chứng Câu ${qNum} trong bài đọc bên trái">
            <div class="rd-ev-quote-head">
                <span class="rd-ev-title"><i class="fa-solid fa-highlighter"></i> DẪN CHỨNG TRONG BÀI ĐỌC</span>
                <span class="rd-ev-jump-pill"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${paraLabel}</span>
            </div>
            <div class="rd-ev-quote-text">“${escapeHtmlSafe(cleanEvEn)}”</div>
        </div>
    ` : "";

    let optsViHtml = "";
    if (Array.isArray(q.optionsVi) && q.optionsVi.some(v => v && v.trim())) {
        const rows = q.optionsVi.map((v, i) => {
            if (!v || !v.trim()) return "";
            const letter = String.fromCharCode(65 + i);
            const isAns = letter === q.correctAnswer;
            const cleanOpt = v.replace(/^[A-D][\.\)]\s*/, "");
            return `<div class="rd-opt-vi-row ${isAns ? "is-correct-vi" : ""}"><strong>${letter}.</strong> ${escapeHtmlSafe(cleanOpt)}</div>`;
        }).filter(Boolean).join("");
        if (rows) {
            optsViHtml = `
                <div class="rd-opts-vi-card">
                    <div class="rd-opts-vi-head"><i class="fa-solid fa-list-check"></i> Dịch các phương án &amp; Đối chiếu:</div>
                    ${rows}
                </div>
            `;
        }
    }

    const formatParaPills = (txt) => escapeHtmlSafe(txt).replace(/\[(?:Đoạn|Paragraph)\s*(\d+)\]/gi, '<span class="rd-para-pill">Đoạn $1</span>');
    const rawExp = (q.explanation || "").trim();
    const rawEvVi = (q.evidenceVi || "").trim();

    let expBlockHtml = "";
    if (rawExp && rawEvVi && rawExp !== rawEvVi) {
        expBlockHtml = `
            <div class="rd-exp-section">
                <div class="rd-exp-row">
                    <strong><i class="fa-solid fa-circle-info text-blue"></i> Giải thích đáp án:</strong>
                    <span>${formatParaPills(rawExp)}</span>
                </div>
                <div class="rd-exp-row">
                    <strong><i class="fa-solid fa-lightbulb text-amber"></i> Dịch &amp; phân tích dẫn chứng:</strong>
                    <span>${formatParaPills(rawEvVi)}</span>
                </div>
            </div>
        `;
    } else if (rawExp || rawEvVi) {
        expBlockHtml = `
            <div class="rd-exp-section">
                <div class="rd-exp-row">
                    <strong><i class="fa-solid fa-lightbulb text-amber"></i> Giải thích &amp; dẫn chứng:</strong>
                    <span>${formatParaPills(rawExp || rawEvVi)}</span>
                </div>
            </div>
        `;
    }

    return `
        <div class="rd-review-detail-box">
            ${qTypeHtml}
            ${qViHtml}
            ${evBoxHtml}
            ${optsViHtml}
            ${expBlockHtml}
        </div>
    `;
}

// Smoothly scroll left Reading passage to highlighted evidence (qId) and pulse active glow
window.scrollToReadingEvidence = function(qId) {
    const passageContainer = document.getElementById("reading-passage-content");
    const evEl = document.getElementById(`passage-ev-${qId}`);
    document.querySelectorAll("#reading-passage-content .cbt-ev-hl").forEach(el => el.classList.remove("active-ev"));
    if (passageContainer && evEl) {
        evEl.classList.add("active-ev");
        const cRect = passageContainer.getBoundingClientRect();
        const eRect = evEl.getBoundingClientRect();
        const targetTop = passageContainer.scrollTop + (eRect.top - cRect.top) - (cRect.height * 0.3);
        passageContainer.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    } else {
        showToast(`Đã đối chiếu Câu ${qId} với đoạn văn bên trái.`, "info");
    }
};

// Smoothly scroll right Questions pane to Question (qId) when clicking badge (X) inside the passage
window.jumpToReadingQuestion = function(qId) {
    document.querySelectorAll("#reading-passage-content .cbt-ev-hl").forEach(el => {
        el.classList.toggle("active-ev", el.id === `passage-ev-${qId}`);
    });
    const qEl = document.getElementById(fLabel(`reading_q_${qId}`));
    if (qEl) {
        qEl.scrollIntoView({ behavior: "smooth", block: "center" });
        qEl.classList.remove("rd-q-jump-pulse");
        void qEl.offsetWidth;
        qEl.classList.add("rd-q-jump-pulse");
    }
};

// Highlighter text support
DOM.btnHighlightText.addEventListener("click", () => {
    state.highlightModeActive = !state.highlightModeActive;
    DOM.btnHighlightText.classList.toggle("active");
    if (state.highlightModeActive) {
        showToast("Đã bật chế độ Highlighter. Hãy bôi đen chữ trong đoạn văn để đánh dấu.", "info");
        document.addEventListener("mouseup", handleTextHighlight);
    } else {
        document.removeEventListener("mouseup", handleTextHighlight);
    }
});

function handleTextHighlight() {
    const selection = window.getSelection();
    if (!selection.rangeCount || selection.isCollapsed) return;
    
    const range = selection.getRangeAt(0);
    const container = document.getElementById("reading-passage-content");
    
    // Check if selection is within passage container
    if (container.contains(range.commonAncestorContainer)) {
        const span = document.createElement("span");
        span.className = "vstep-highlight";
        try {
            range.surroundContents(span);
        } catch (e) {
            console.warn("Complex highlight ranges are not surroundable:", e);
        }
        selection.removeAllRanges();
    }
}

// ==========================================================================
// 9. Writing Skill Controller
// ==========================================================================
function renderWritingPart(partId) {
    const partData = state.testData.writing.parts.find(p => p.partId === partId);
    if (!partData) return;
    
    DOM.writingPartTitle.textContent = partData.title.toUpperCase();
    DOM.writingPartInstructions.textContent = partData.instructions;
    DOM.writingPromptContent.innerHTML = partData.prompt;
    
    // Bind current written answer
    const savedAns = state.answers.writing[partId.toString()] || "";
    DOM.writingTextarea.value = savedAns;
    DOM.writingTextarea.readOnly = Boolean(state.isReviewMode);
    
    // Word counter update
    updateWordCount(savedAns);

    // Handle dedicated Writing Review & Solution Tab Bar when submitted
    const wTabs = document.getElementById("writing-review-tabs");
    const wSplit = document.getElementById("writing-exam-split");
    const wSolPanel = document.getElementById("writing-solution-tab-panel");

    if (wTabs && wSplit && wSolPanel) {
        if (state.isReviewMode) {
            wTabs.style.display = "flex";
            const showSol = state.writingReviewTab === "solution";
            wTabs.querySelectorAll(".skill-sol-tab").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.wtab === state.writingReviewTab);
                btn.onclick = () => {
                    state.writingReviewTab = btn.dataset.wtab;
                    renderWritingPart(state.activePart);
                };
            });

            if (showSol) {
                wSplit.style.display = "none";
                wSolPanel.style.display = "block";
                document.body.classList.remove("lock-scroll");
                wSolPanel.innerHTML = "";
                renderWritingResultView(wSolPanel);
                // Auto-select the matching Task tab (Task 1 or Task 2)
                const matchingTab = wSolPanel.querySelector(`.wr-task-tab[data-wtask="${partId}"]`);
                if (matchingTab) matchingTab.click();
            } else {
                wSplit.style.display = "";
                wSolPanel.style.display = "none";
                document.body.classList.add("lock-scroll");
            }
        } else {
            wTabs.style.display = "none";
            wSplit.style.display = "";
            wSolPanel.style.display = "none";
        }
    }
}

DOM.writingTextarea.addEventListener("input", (e) => {
    if (state.isReviewMode) return;
    const val = e.target.value;
    state.answers.writing[state.activePart.toString()] = val;
    updateWordCount(val);
    updateBottomNavPills();
    updateProgressRatioLabel();
});

function updateWordCount(text) {
    const words = text.trim().split(/\s+/).filter(w => w.length > 0);
    DOM.writingWordCount.textContent = words.length;
}

// ==========================================================================
// 10. Speaking Skill Controller
// ==========================================================================
const SPEAKING_TIMINGS = {
    1: { prep: 0, speak: 180 }, // Part 1
    2: { prep: 60, speak: 180 }, // Part 2
    3: { prep: 60, speak: 240 }  // Part 3
};

function renderSpeakingPart(partId) {
    const partData = state.testData.speaking.parts.find(p => p.partId === partId);
    if (!partData) return;

    const sTabs = document.getElementById("speaking-review-tabs");
    const sExamLayout = document.getElementById("speaking-exam-layout");
    const sPlaybackPanel = document.getElementById("speaking-review-playback-panel");
    const sSolPanel = document.getElementById("speaking-solution-tab-panel");

    if (state.isReviewMode && sTabs && sExamLayout && sPlaybackPanel && sSolPanel) {
        stopSpeakingSubTimer();
        stopSpeakingVisualizer();
        sTabs.style.display = "flex";
        sExamLayout.style.display = "none";

        sTabs.querySelectorAll(".skill-sol-tab").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.stab === state.speakingReviewTab);
            btn.onclick = () => {
                if ("speechSynthesis" in window) window.speechSynthesis.cancel();
                state.speakingReviewTab = btn.dataset.stab;
                renderSpeakingPart(state.activePart);
            };
        });

        if (state.speakingReviewTab === "solution") {
            sPlaybackPanel.style.display = "none";
            sSolPanel.style.display = "block";
            sSolPanel.innerHTML = "";
            renderSpeakingSolutionOnlyView(sSolPanel, partId);
        } else {
            sSolPanel.style.display = "none";
            sPlaybackPanel.style.display = "block";
            sPlaybackPanel.innerHTML = "";
            renderSpeakingPlaybackOnlyView(sPlaybackPanel, partId);
        }
        return;
    }

    if (sTabs) sTabs.style.display = "none";
    if (sExamLayout) sExamLayout.style.display = "";
    if (sPlaybackPanel) sPlaybackPanel.style.display = "none";
    if (sSolPanel) sSolPanel.style.display = "none";
    
    DOM.speakingPromptContent.innerHTML = partData.prompt;
    
    // Initiate timing parameters
    const timings = SPEAKING_TIMINGS[partId];
    
    if (timings.prep > 0) {
        startSpeakingPrep(timings.prep, timings.speak);
    } else {
        // Skip prep stage
        startSpeakingRecord(timings.speak);
    }
}

function startSpeakingPrep(prepTime, speakTime) {
    state.speakingStage = "prep";
    state.speakingTimeRemaining = prepTime;

    const panel = document.querySelector(".speaking-recording-panel");
    if (panel) {
        panel.classList.remove("recording");
        panel.classList.add("preparing");
    }
    
    DOM.speakingStageLabel.textContent = "CHUẨN BỊ";
    DOM.speakingStageLabel.style.color = "var(--color-amber)";
    DOM.speakingTimerRingProgress.style.stroke = "var(--color-amber)";
    DOM.speakingStatusText.textContent = "ĐANG CHUẨN BỊ (CHƯA THU ÂM)";
    DOM.btnSpeakingSkipPrep.style.display = state.isTeacher ? "inline-flex" : "none";
    DOM.speakingRecordIndicator.style.display = "none";

    stopSpeakingVisualizer();
    drawIdleSpeakingBars(DOM.speakingWaveformCanvas);
    
    // Synthesized warning sound (oscillator beep)
    playSynthesizedTone(600, 0.2);
    
    // Start interval
    runSpeakingSubTimer(prepTime, () => {
        // Callback when prep completes -> start recording
        startSpeakingRecord(speakTime);
    });
}

DOM.btnSpeakingSkipPrep.addEventListener("click", () => {
    if (state.speakingStage === "prep") {
        stopSpeakingSubTimer();
        const timings = SPEAKING_TIMINGS[state.activePart];
        startSpeakingRecord(timings.speak);
    }
});

// Pick the best cross-browser audio MIME type (Chrome/Edge -> webm/opus, Safari/macOS -> mp4)
function getSupportedAudioMimeType() {
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
        return "";
    }
    const candidates = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus"
    ];
    for (const mime of candidates) {
        try {
            if (MediaRecorder.isTypeSupported(mime)) return mime;
        } catch (e) {}
    }
    return "";
}

function getAudioFileExtension(mimeType) {
    const m = String(mimeType || "").toLowerCase();
    if (m.includes("mp4") || m.includes("m4a") || m.includes("aac")) return "m4a";
    if (m.includes("ogg")) return "ogg";
    if (m.includes("wav")) return "wav";
    return "webm";
}

async function getSavedSpeakingBlob(testId, partId) {
    const cacheKey = `${testId}_${partId}`;
    const cached = state.speakingRecordingsCache && state.speakingRecordingsCache[cacheKey];
    if (cached && cached.size > 0) return cached;
    try {
        const dbBlob = await VstepDB.getAudioRecording(testId, partId);
        if (dbBlob && dbBlob.size > 0) {
            if (state.speakingRecordingsCache) state.speakingRecordingsCache[cacheKey] = dbBlob;
            return dbBlob;
        }
    } catch (e) {
        console.warn("IndexedDB getAudioRecording fallback error:", e);
    }
    return null;
}

function clearSpeakingTimerOnly() {
    if (state.speakingTimerInterval) {
        clearInterval(state.speakingTimerInterval);
        state.speakingTimerInterval = null;
    }
}

async function finalizeSpeakingRecording() {
    clearSpeakingTimerOnly();
    const rec = state.speakingMediaRecorder;
    if (rec && rec.state === "recording") {
        const stopDone = new Promise((resolve) => {
            const origOnStop = rec.onstop;
            rec.onstop = async (ev) => {
                try {
                    if (typeof origOnStop === "function") {
                        await origOnStop(ev);
                    }
                } finally {
                    resolve();
                }
            };
            // Safety fallback in case browser never fires onstop
            setTimeout(resolve, 2500);
        });
        state.speakingStopPromise = stopDone;
        state.speakingMediaRecorder = null;
        try {
            if (typeof rec.requestData === "function") rec.requestData();
        } catch (e) {}
        try {
            rec.stop();
        } catch (e) {
            state.speakingStopPromise = null;
            return;
        }
        await stopDone;
        state.speakingStopPromise = null;
    } else if (state.speakingStopPromise) {
        await state.speakingStopPromise;
    }
}

async function startSpeakingRecord(speakTime) {
    // Ensure any previous speaking recorder is cleanly finalized before starting a new one
    await finalizeSpeakingRecording();

    // Abort if user already switched away from Speaking or entered Review Mode while awaiting
    if (state.activeSkill !== "speaking" || state.isReviewMode) return;

    state.speakingStage = "speak";
    state.speakingTimeRemaining = speakTime;

    const recordedTestId = state.testId;
    const recordedPartId = state.activePart;

    const panel = document.querySelector(".speaking-recording-panel");
    if (panel) {
        panel.classList.remove("preparing");
        panel.classList.add("recording");
    }
    
    DOM.speakingStageLabel.textContent = "ĐANG THU ÂM";
    DOM.speakingStageLabel.style.color = "var(--color-red)";
    DOM.btnSpeakingSkipPrep.style.display = "none";
    DOM.speakingRecordIndicator.style.display = "flex";
    DOM.speakingTimerRingProgress.style.stroke = "var(--color-red)";
    
    // Double synthesized beep to start speaking
    playSynthesizedTone(880, 0.15);
    setTimeout(() => playSynthesizedTone(880, 0.15), 200);
    
    // Initialize recording
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Abort cleanly if user navigated away while granting mic permission
        if (state.activeSkill !== "speaking" || state.isReviewMode || state.activePart !== recordedPartId) {
            stream.getTracks().forEach(track => track.stop());
            return;
        }

        state.speakingStream = stream;
        const localChunks = [];
        state.speakingAudioChunks = localChunks;
        
        // Start lively responsive bar equalizer visualizer
        setupSpeakingVisualizer(stream);
        
        const preferredMime = getSupportedAudioMimeType();
        const mediaRecorder = preferredMime
            ? new MediaRecorder(stream, { mimeType: preferredMime })
            : new MediaRecorder(stream);
        state.speakingMediaRecorder = mediaRecorder;
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
                localChunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = async () => {
            try {
                const actualMime =
                    (mediaRecorder && mediaRecorder.mimeType) ||
                    (localChunks[0] && localChunks[0].type) ||
                    preferredMime ||
                    "audio/webm";
                const audioBlob = new Blob(localChunks, { type: actualMime });

                if (audioBlob.size > 0) {
                    state.speakingRecordingsCache[`${recordedTestId}_${recordedPartId}`] = audioBlob;
                    try {
                        await VstepDB.saveAudioRecording(recordedTestId, recordedPartId, audioBlob);
                    } catch (dbErr) {
                        console.warn("IndexedDB saveAudioRecording error (kept in memory cache):", dbErr);
                    }
                    showToast(`Đã lưu bài thu âm Speaking Part ${recordedPartId} thành công.`, "success");
                }
            } finally {
                // Always release mic tracks & visualizer cleanly
                stream.getTracks().forEach(track => track.stop());
                if (state.speakingStream === stream) {
                    state.speakingStream = null;
                }
                stopSpeakingVisualizer();
                updateBottomNavPills();
                updateProgressRatioLabel();
            }
        };
        
        // Timeslice 1000ms guarantees chunks are continuously collected across Chrome, Safari, and Edge
        mediaRecorder.start(1000);
        DOM.speakingStatusText.textContent = "GHI ÂM ĐANG BẬT — NÓI VÀO MICRO";
        
    } catch (e) {
        console.error("Speaking mic initialization failed:", e);
        showToast("Không tìm thấy Microphone hoặc lỗi quyền thu âm.", "error");
        DOM.speakingStatusText.textContent = "Lỗi thiết bị micro!";
        drawIdleSpeakingBars(DOM.speakingWaveformCanvas);
    }
    
    // Start countdown timer (IMPORTANT: runSpeakingSubTimer only clears timers, NEVER stops the active recorder!)
    runSpeakingSubTimer(speakTime, () => {
        stopSpeakingRecording();
    });
}

async function stopSpeakingRecording() {
    await finalizeSpeakingRecording();
    
    // Beep at completion
    playSynthesizedTone(440, 0.3);
    
    DOM.speakingRecordIndicator.style.display = "none";
    DOM.speakingStatusText.textContent = "GHI ÂM TẮT";

    // Teacher Freedom Mode: never auto-jump parts or auto-submit exam
    if (state.isTeacher) {
        showToast("Đã kết thúc giờ thu âm phần này (Chế độ GV: tự do chuyển phần hoặc xem đáp án).", "info");
        return;
    }
    
    // Auto advance to next Speaking part, or auto-submit
    setTimeout(() => {
        if (state.isReviewMode || state.activeSkill !== "speaking") return;
        if (state.activePart < 3) {
            loadSkillPart("speaking", state.activePart + 1);
        } else {
            showToast("Đã hoàn thành phần thi Nói. Đang tự động nộp bài...", "success");
            setTimeout(() => {
                submitExam();
            }, 800);
        }
    }, 1000);
}

function runSpeakingSubTimer(totalSecs, callback) {
    // Only clear any previous countdown interval; do NOT stop an active MediaRecorder!
    clearSpeakingTimerOnly();
    
    let elapsed = 0;
    DOM.speakingRingTimerVal.textContent = formatTime(totalSecs);
    setTimerRingProgress(100);
    
    state.speakingTimerInterval = setInterval(() => {
        elapsed++;
        const remaining = totalSecs - elapsed;
        state.speakingTimeRemaining = remaining;
        
        DOM.speakingRingTimerVal.textContent = formatTime(remaining);
        
        // Progress percentage for circular ring SVG
        const pct = (remaining / totalSecs) * 100;
        setTimerRingProgress(pct);
        
        if (remaining <= 0) {
            clearInterval(state.speakingTimerInterval);
            state.speakingTimerInterval = null;
            callback();
        }
    }, 1000);
}

function stopSpeakingSubTimer() {
    finalizeSpeakingRecording();
}

function setTimerRingProgress(percent) {
    const circle = DOM.speakingTimerRingProgress;
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius; // ~534
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

function drawRoundedBar(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

function syncCanvasHiDPI(canvas) {
    if (!canvas) return { width: 320, height: 112 };
    const rect = canvas.getBoundingClientRect();
    const cssW = Math.max(200, Math.round(rect.width || 320));
    const cssH = Math.max(70, Math.round(rect.height || 112));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { width: cssW, height: cssH, ctx };
}

function drawIdleSpeakingBars(canvas) {
    if (!canvas) return;
    const { width, height, ctx } = syncCanvasHiDPI(canvas);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, width, height);

    const barCount = 32;
    const padX = 16;
    const bottomPad = 14;
    const usableW = width - padX * 2;
    const step = usableW / barCount;
    const barW = Math.max(3, step * 0.56);

    for (let i = 0; i < barCount; i++) {
        const x = padX + i * step + (step - barW) / 2;
        const h = 6;
        ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
        drawRoundedBar(ctx, x, height - bottomPad - h, barW, h, 3);
    }
}

function setupSpeakingVisualizer(stream) {
    stopSpeakingVisualizer();

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    state.audioContext = new AudioCtx();
    if (state.audioContext.state === "suspended") {
        state.audioContext.resume().catch(() => {});
    }

    const source = state.audioContext.createMediaStreamSource(stream);
    state.analyser = state.audioContext.createAnalyser();
    state.analyser.fftSize = 256;
    state.analyser.smoothingTimeConstant = 0.72;
    state.analyser.minDecibels = -85;
    state.analyser.maxDecibels = -15;
    source.connect(state.analyser);

    const canvas = DOM.speakingWaveformCanvas;
    const freqData = new Uint8Array(state.analyser.frequencyBinCount);
    const timeData = new Uint8Array(state.analyser.fftSize);
    const barCount = 32;
    const smoothed = new Float32Array(barCount);
    const peaks = new Float32Array(barCount);

    function draw() {
        if (!state.analyser) return;
        state.visualizerInterval = requestAnimationFrame(draw);

        const { width, height, ctx } = syncCanvasHiDPI(canvas);
        state.analyser.getByteFrequencyData(freqData);
        state.analyser.getByteTimeDomainData(timeData);

        // Compute voice RMS loudness so even gentle voice clearly animates the bars
        let sumSq = 0;
        for (let i = 0; i < timeData.length; i++) {
            const v = (timeData[i] - 128) / 128;
            sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / timeData.length);
        const voiceBoost = Math.min(1, rms * 4.5);

        // Background
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, "#0b1120");
        bgGrad.addColorStop(1, "#0f172a");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        const padX = 16;
        const topSafe = 32; // space for top-left status label
        const bottomPad = 14;
        const maxBarH = Math.max(24, height - topSafe - bottomPad);
        const usableW = width - padX * 2;
        const step = usableW / barCount;
        const barW = Math.max(3.5, step * 0.58);
        const half = barCount / 2;

        // Symmetric voice-spectrum bars radiating cleanly from center
        for (let i = 0; i < barCount; i++) {
            const distFromCenter = Math.abs(i - (half - 0.5)) / half; // 0 at center, ~1 at edges
            const binIdx = Math.min(44, Math.max(1, Math.floor(1 + distFromCenter * 34)));
            const freqNorm = freqData[binIdx] / 255;

            // Blend frequency energy + overall voice loudness with natural bell contour
            const contour = 1 - distFromCenter * 0.45;
            const targetNorm = Math.min(1, (freqNorm * 0.78 + voiceBoost * 0.55) * contour);
            const targetH = Math.max(6, targetNorm * maxBarH);

            // Fast rise, smooth fall for lively equalizer bounce
            if (targetH > smoothed[i]) {
                smoothed[i] += (targetH - smoothed[i]) * 0.55;
            } else {
                smoothed[i] += (targetH - smoothed[i]) * 0.18;
            }

            // Floating peak cap
            if (smoothed[i] > peaks[i]) {
                peaks[i] = smoothed[i];
            } else {
                peaks[i] = Math.max(6, peaks[i] - 0.9);
            }

            const barH = smoothed[i];
            const x = padX + i * step + (step - barW) / 2;
            const y = height - bottomPad - barH;

            // Vibrant vertical gradient per bar (cyan -> violet -> rose/pink)
            const barGrad = ctx.createLinearGradient(0, height - bottomPad, 0, topSafe);
            barGrad.addColorStop(0, "#38bdf8");
            barGrad.addColorStop(0.45, "#a855f7");
            barGrad.addColorStop(1, "#f43f5e");
            ctx.fillStyle = barH > 8 ? barGrad : "rgba(148, 163, 184, 0.35)";
            drawRoundedBar(ctx, x, y, barW, barH, barW / 2);

            // Subtle glowing peak cap when voice is active
            if (peaks[i] > 10) {
                ctx.fillStyle = "rgba(251, 113, 133, 0.85)";
                drawRoundedBar(ctx, x, height - bottomPad - peaks[i] - 3, barW, 2.5, 1.5);
            }
        }
    }

    draw();
}

function stopSpeakingVisualizer() {
    if (state.visualizerInterval) {
        cancelAnimationFrame(state.visualizerInterval);
        state.visualizerInterval = null;
    }
    state.analyser = null;
    if (state.audioContext) {
        try { state.audioContext.close(); } catch (e) {}
        state.audioContext = null;
    }
    const panel = document.querySelector(".speaking-recording-panel");
    if (panel) {
        panel.classList.remove("recording");
    }
    if (DOM.speakingWaveformCanvas) {
        drawIdleSpeakingBars(DOM.speakingWaveformCanvas);
    }
}

// Notification sound tones generators (oscillator synthesizers)
function playSynthesizedTone(freq, duration) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.02);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime + duration - 0.05);
        gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
        console.warn("Tones fail:", e);
    }
}

// ==========================================================================
// 11. Bottom Navigation Actions & Save functions
// ==========================================================================
function attachEventListeners() {
    // Nav pills clicking
    document.querySelectorAll(".nav-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            const skill = pill.dataset.skill;
            const part = parseInt(pill.dataset.part);
            
            // Limit navigation to the active skill only (Teachers & Review Mode have unrestricted navigation!)
            if (!state.isTeacher && !state.isReviewMode && skill !== state.activeSkill) {
                const skillOrder = ["listening", "reading", "writing", "speaking"];
                const activeIndex = skillOrder.indexOf(state.activeSkill);
                const targetIndex = skillOrder.indexOf(skill);
                
                if (targetIndex < activeIndex) {
                    showToast("Không thể quay lại kỹ năng đã hoàn thành.", "error");
                } else {
                    showToast("Vui lòng làm bài theo trình tự. Bạn không thể nhảy sang kỹ năng tiếp theo.", "error");
                }
                return; // Block navigation
            }
            
            loadSkillPart(skill, part);
        });
    });

    // Review Mode & Exam Report Modal Listeners
    const btnOpenReportModal = document.getElementById("btn-open-report-modal");
    if (btnOpenReportModal) {
        btnOpenReportModal.addEventListener("click", () => {
            openExamReportModal();
        });
    }

    const btnCloseReportX = document.getElementById("btn-close-report-x");
    if (btnCloseReportX) {
        btnCloseReportX.addEventListener("click", () => {
            closeExamReportModal();
        });
    }

    const btnReportReviewExam = document.getElementById("btn-report-review-exam");
    if (btnReportReviewExam) {
        btnReportReviewExam.addEventListener("click", () => {
            closeExamReportModal();
            DOM.prepScreen.classList.remove("active");
            DOM.resultScreen.classList.remove("active");
            DOM.examScreen.classList.add("active");
            showToast("Đang hiển thị kết quả trực tiếp trên đề thi. Bấm các nút bên dưới để chuyển giữa 4 kỹ năng.", "info");
        });
    }

    const btnReportGoWriting = document.getElementById("btn-report-go-writing");
    if (btnReportGoWriting) {
        btnReportGoWriting.addEventListener("click", () => {
            closeExamReportModal();
            state.writingReviewTab = "solution";
            DOM.prepScreen.classList.remove("active");
            DOM.resultScreen.classList.remove("active");
            DOM.examScreen.classList.add("active");
            loadSkillPart("writing", 1);
        });
    }

    const btnReportGoSpeaking = document.getElementById("btn-report-go-speaking");
    if (btnReportGoSpeaking) {
        btnReportGoSpeaking.addEventListener("click", () => {
            closeExamReportModal();
            state.speakingReviewTab = "solution";
            DOM.prepScreen.classList.remove("active");
            DOM.resultScreen.classList.remove("active");
            DOM.examScreen.classList.add("active");
            loadSkillPart("speaking", 1);
        });
    }

    const reportModalOverlay = document.getElementById("exam-report-modal");
    if (reportModalOverlay) {
        reportModalOverlay.addEventListener("click", (e) => {
            if (e.target === reportModalOverlay) {
                closeExamReportModal();
            }
        });
    }

    const restartExamFlow = async () => {
        await clearExamHistoryForCurrentTest({ returnToPrep: true });
    };

    // Prep Screen: Resume Saved Progress & Clear Exam History
    const btnResumeProgress = document.getElementById("btn-resume-progress");
    if (btnResumeProgress) {
        btnResumeProgress.addEventListener("click", () => {
            const snap = readExamProgressSnapshot(state.testId);
            enterExamPortal({ resumeSnapshot: snap || { activeSkill: "listening", activePart: 1 } });
        });
    }

    const btnPrepClearHistory = document.getElementById("btn-prep-clear-history");
    if (btnPrepClearHistory) {
        btnPrepClearHistory.addEventListener("click", async () => {
            await clearExamHistoryForCurrentTest({ returnToPrep: false });
        });
    }

    const btnClearHistoryExam = document.getElementById("btn-clear-history-exam");
    if (btnClearHistoryExam) {
        btnClearHistoryExam.addEventListener("click", async () => {
            await clearExamHistoryForCurrentTest({ returnToPrep: true });
        });
    }

    // Auto-save quietly before closing/refreshing tab during an active exam
    window.addEventListener("beforeunload", () => {
        if (DOM.examScreen && DOM.examScreen.classList.contains("active") && !state.isReviewMode) {
            saveExamProgressSnapshot(true);
        }
    });

    const btnReviewRestart = document.getElementById("btn-review-restart");
    if (btnReviewRestart) {
        btnReviewRestart.addEventListener("click", restartExamFlow);
    }

    const btnTeacherStudentMgmt = document.getElementById("btn-teacher-student-mgmt");
    if (btnTeacherStudentMgmt) {
        btnTeacherStudentMgmt.addEventListener("click", () => {
            if (!state.isTeacher) return;
            if (window.VstepStudentManager) window.VstepStudentManager.openModal();
        });
    }

    const btnTeacherExamStudentMgmt = document.getElementById("btn-teacher-exam-student-mgmt");
    if (btnTeacherExamStudentMgmt) {
        btnTeacherExamStudentMgmt.addEventListener("click", () => {
            if (!state.isTeacher) return;
            if (window.VstepStudentManager) window.VstepStudentManager.openModal();
        });
    }

    // Teacher Freedom Tools Listeners
    const btnTeacherQuickSol = document.getElementById("btn-teacher-quick-solutions");
    if (btnTeacherQuickSol) {
        btnTeacherQuickSol.addEventListener("click", async () => {
            if (!state.isTeacher) return;
            stopWebcam();
            stopDeviceVisualizer();
            DOM.sampleAudio.pause();
            if (!state.candidatePhoto) {
                DOM.examAvatar.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%237c3aed'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
                DOM.resultAvatar.src = DOM.examAvatar.src;
            }
            DOM.prepScreen.classList.remove("active");
            await submitExam(true);
            showToast("👑 Đã mở màn hình Đáp án & Bài mẫu chi tiết 4 kỹ năng!", "success");
        });
    }

    const teacherExamSwitcher = document.getElementById("teacher-test-switcher");
    if (teacherExamSwitcher) {
        teacherExamSwitcher.addEventListener("change", (e) => {
            teacherSwitchTest(e.target.value, false);
        });
    }

    const teacherResultSwitcher = document.getElementById("teacher-result-test-switcher");
    if (teacherResultSwitcher) {
        teacherResultSwitcher.addEventListener("change", (e) => {
            teacherSwitchTest(e.target.value, true);
        });
    }

    const btnTeacherToggleTimer = document.getElementById("btn-teacher-toggle-timer");
    const toggleTeacherTimer = () => {
        if (!state.isTeacher) return;
        state.timerPaused = !state.timerPaused;
        if (btnTeacherToggleTimer) {
            btnTeacherToggleTimer.classList.toggle("paused", state.timerPaused);
            btnTeacherToggleTimer.innerHTML = state.timerPaused
                ? `<i class="fa-solid fa-play"></i> <span>Chạy giờ</span>`
                : `<i class="fa-solid fa-pause"></i> <span>Dừng giờ</span>`;
        }
        DOM.timerCapsule.classList.toggle("timer-paused", state.timerPaused);
        showToast(state.timerPaused ? "⏸️ Đã tạm dừng đồng hồ thi." : "▶️ Đồng hồ thi đang tiếp tục chạy.", "info");
    };
    if (btnTeacherToggleTimer) btnTeacherToggleTimer.addEventListener("click", toggleTeacherTimer);
    if (DOM.timerCapsule) {
        DOM.timerCapsule.addEventListener("click", () => {
            if (state.isTeacher) toggleTeacherTimer();
        });
    }

    const btnTeacherViewAnswers = document.getElementById("btn-teacher-view-answers");
    if (btnTeacherViewAnswers) {
        btnTeacherViewAnswers.addEventListener("click", async () => {
            if (!state.isTeacher) return;
            await submitExam(true);
            showToast("👑 Đã mở bảng Đáp án & Bài mẫu!", "info");
        });
    }

    const btnTeacherBackToExam = document.getElementById("btn-teacher-back-to-exam");
    if (btnTeacherBackToExam) {
        btnTeacherBackToExam.addEventListener("click", () => {
            if (!state.isTeacher) return;
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
            DOM.resultScreen.classList.remove("active");
            DOM.examScreen.classList.add("active");
            if (!state.globalInterval) initExamTimers();
            loadSkillPart(state.activeSkill || "listening", state.activePart || 1);
            showToast("↩️ Đã quay lại giao diện đề thi.", "info");
        });
    }
    
    // Toggle navigation bar collapse
    DOM.btnToggleMenu.addEventListener("click", () => {
        DOM.examFooter.classList.toggle("collapsed");
        
        // Setup floating display button if collapsed
        let floatBtn = document.getElementById("float-menu-btn");
        if (!floatBtn) {
            floatBtn = document.createElement("button");
            floatBtn.id = "float-menu-btn";
            floatBtn.className = "show-menu-floating-btn";
            floatBtn.innerHTML = "<i class='fa-solid fa-eye'></i>";
            document.body.appendChild(floatBtn);
            
            floatBtn.addEventListener("click", () => {
                DOM.examFooter.classList.remove("collapsed");
                floatBtn.style.display = "none";
            });
        }
        
        if (DOM.examFooter.classList.contains("collapsed")) {
            floatBtn.style.display = "flex";
        } else {
            floatBtn.style.display = "none";
        }
    });
    
    // Next button
    DOM.btnNextPart.addEventListener("click", () => {
        const skill = state.activeSkill;
        const part = state.activePart;
        
        if (skill === "listening") {
            if (part < 3) {
                loadSkillPart(skill, part + 1);
            } else {
                loadSkillPart("reading", 1);
            }
        } else if (skill === "reading") {
            if (part < 4) {
                loadSkillPart(skill, part + 1);
            } else {
                loadSkillPart("writing", 1);
            }
        } else if (skill === "writing") {
            if (part < 2) {
                loadSkillPart(skill, part + 1);
            } else {
                loadSkillPart("speaking", 1);
            }
        } else if (skill === "speaking") {
            if (part < 3) {
                loadSkillPart(skill, part + 1);
            } else if (state.isReviewMode) {
                openExamReportModal();
            } else {
                showToast("Bạn đang ở phần cuối cùng của bài thi. Hãy nhấn 'Nộp bài' để hoàn tất.", "info");
            }
        }
    });
    
    // Save progress button (answers + current skill/part + remaining timers)
    DOM.btnSaveProgress.addEventListener("click", async () => {
        await saveExamProgressSnapshot(false);
    });
    
    // Submit Exam click
    DOM.btnSubmitExam.addEventListener("click", () => {
        const confirmSubmit = confirm("Bạn có chắc chắn muốn nộp bài thi? Các câu trả lời của bạn sẽ được lưu lại và chấm điểm.");
        if (confirmSubmit) {
            submitExam();
        }
    });
    
    // Close detail result panel
    DOM.btnCloseDetails.addEventListener("click", () => {
        DOM.resultDetailsPanel.style.display = "none";
    });
    
    // Restart test
    DOM.btnRestartExam.addEventListener("click", restartExamFlow);

    // Logout/Switch account
    const btnLogout = document.getElementById("btn-logout-exam");
    if (btnLogout) {
        btnLogout.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.clear();
            location.reload();
        });
    }
}

function updateBottomNavPills() {
    document.querySelectorAll(".nav-pill").forEach(pill => {
        const skill = pill.dataset.skill;
        const part = parseInt(pill.dataset.part);
        
        // Clear active and locked states
        pill.classList.remove("active", "answered", "visited", "locked");
        
        // Lock pills of other skills (Teachers & Review Mode have full freedom across all skills & parts!)
        if (!state.isTeacher && !state.isReviewMode && skill !== state.activeSkill) {
            pill.classList.add("locked");
        }
        
        if (state.activeSkill === skill && state.activePart === part) {
            pill.classList.add("active");
            return;
        }
        
        // Answered check
        let isAnswered = false;
        
        if (skill === "listening") {
            // Part 1: Q1-8, Part 2: Q9-20, Part 3: Q21-35
            const qRanges = { 1: [1, 8], 2: [9, 20], 3: [21, 35] };
            const range = qRanges[part];
            let ansCount = 0;
            for (let id = range[0]; id <= range[1]; id++) {
                if (state.answers.listening[id]) ansCount++;
            }
            if (ansCount > 0) {
                isAnswered = true;
                pill.classList.add("answered");
            }
        } else if (skill === "reading") {
            // Part 1: Q1-10, Part 2: Q11-20, Part 3: Q21-30, Part 4: Q31-40
            const qRanges = { 1: [1, 10], 2: [11, 20], 3: [21, 30], 4: [31, 40] };
            const range = qRanges[part];
            let ansCount = 0;
            for (let id = range[0]; id <= range[1]; id++) {
                if (state.answers.reading[id]) ansCount++;
            }
            if (ansCount > 0) {
                isAnswered = true;
                pill.classList.add("answered");
            }
        } else if (skill === "writing") {
            if (state.answers.writing[part.toString()]) {
                isAnswered = true;
                pill.classList.add("answered");
            }
        } else if (skill === "speaking") {
            // Speaks are async cache/IndexedDB checks
            getSavedSpeakingBlob(state.testId, part).then(blob => {
                if (blob && blob.size > 0) {
                    pill.classList.add("answered");
                }
            });
        }
    });
}

// ==========================================================================
// 12. Exam Submit, VSTEP Scoring & Flagship 4-Skill Result Views
// ==========================================================================
function getVstepBandInfo(correct, total, answered) {
    const rawTen = total > 0 ? (correct / total) * 10 : 0;
    const vstepScore = Math.round(rawTen * 2) / 2; // VSTEP 0.5-point scale
    if (!answered || answered <= 0) {
        return {
            score10: "0.0",
            badge: "CHƯA LÀM",
            cls: "band-empty",
            label: "CHƯA CÓ BÀI LÀM",
            sub: "Chưa ghi nhận câu trả lời nào để đánh giá bậc năng lực VSTEP."
        };
    }
    if (vstepScore >= 8.5) {
        return {
            score10: vstepScore.toFixed(1),
            badge: "BẬC 5 (C1)",
            cls: "band-c1",
            label: "🏅 ĐẠT CHUẨN C1 (VƯỢT CHUẨN B1 - B2)",
            sub: "Xuất sắc! Kết quả vượt xa chuẩn đầu ra B1 (≥ 4.0) và B2 (≥ 6.0)."
        };
    }
    if (vstepScore >= 6.0) {
        return {
            score10: vstepScore.toFixed(1),
            badge: "BẬC 4 (B2)",
            cls: "band-b2",
            label: "🏅 ĐẠT CHUẨN B2 (ĐẠT CẢ B1 & B2)",
            sub: "Chúc mừng! Bài thi đạt chuẩn B2 (≥ 6.0/10) theo khung năng lực VSTEP."
        };
    }
    if (vstepScore >= 4.0) {
        return {
            score10: vstepScore.toFixed(1),
            badge: "BẬC 3 (B1)",
            cls: "band-b1",
            label: "🏅 ĐẠT CHUẨN B1 (CHƯA ĐẠT B2)",
            sub: "Bài thi đạt chuẩn B1 (≥ 4.0/10). Cần đạt từ 6.0/10 trở lên để đạt chuẩn B2."
        };
    }
    return {
        score10: vstepScore.toFixed(1),
        badge: "DƯỚI B1",
        cls: "band-fail",
        label: "❌ CHƯA ĐẠT CHUẨN B1 - B2",
        sub: "Cần đạt tối thiểu 4.0/10 để đạt chuẩn B1 và 6.0/10 để đạt chuẩn B2."
    };
}

function stripHtmlForPrompt(html) {
    if (!html) return "";
    const tmp = document.createElement("div");
    tmp.innerHTML = String(html).replace(/<\/li>/gi, "\n").replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n");
    return (tmp.textContent || tmp.innerText || "").replace(/\n{3,}/g, "\n\n").trim();
}

function getWritingBandFromScore(score10) {
    const s = Number(score10 || 0);
    if (s >= 8.5) return { badge: "BẬC 5 (C1)", cls: "band-c1" };
    if (s >= 6.0) return { badge: "BẬC 4 (B2)", cls: "band-b2" };
    if (s >= 4.0) return { badge: "BẬC 3 (B1)", cls: "band-b1" };
    return { badge: "DƯỚI B1", cls: "band-fail" };
}

function updateWritingOverviewCard(bundle, totalWords, status) {
    const mainEl = document.getElementById("score-writing-main");
    const bandEl = document.getElementById("score-writing-band");
    const subEl = document.getElementById("score-writing-vstep");
    const rScoreEl = document.getElementById("report-writing-score");
    const rBandEl = document.getElementById("report-writing-band");
    const rSubEl = document.getElementById("report-writing-sub");

    if (status === "graded" && bundle) {
        const band = getWritingBandFromScore(bundle.finalScore);
        if (mainEl) {
            mainEl.className = "score-num text-amber";
            mainEl.innerHTML = `<span id="score-writing-words">${bundle.finalScore.toFixed(1)}</span><small>/10</small>`;
        }
        if (bandEl) {
            bandEl.textContent = band.badge;
            bandEl.className = `score-band-pill ${band.cls}`;
        }
        if (subEl) {
            subEl.innerHTML = `T1: <strong>${bundle.s1.toFixed(1)}</strong> • T2: <strong>${bundle.s2.toFixed(1)}</strong> (${totalWords} từ)`;
        }
        if (rScoreEl) rScoreEl.textContent = `${bundle.finalScore.toFixed(1)} / 10`;
        if (rBandEl) {
            rBandEl.textContent = band.badge;
            rBandEl.className = `score-band-pill ${band.cls}`;
        }
        if (rSubEl) rSubEl.textContent = `T1: ${bundle.s1.toFixed(1)} • T2: ${bundle.s2.toFixed(1)} (${totalWords} từ)`;
    } else if (status === "loading") {
        if (mainEl) {
            mainEl.className = "score-num score-num-text text-amber";
            mainEl.innerHTML = `<span id="score-writing-words">${totalWords}</span><small> từ</small>`;
        }
        if (bandEl) {
            bandEl.textContent = "ĐANG CHẤM...";
            bandEl.className = "score-band-pill pill-amber";
        }
        if (subEl) {
            subEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Trợ lý Miss Nguyệt đang chấm bài...`;
        }
        if (rScoreEl) rScoreEl.textContent = `${totalWords} từ`;
        if (rBandEl) {
            rBandEl.textContent = "ĐANG CHẤM...";
            rBandEl.className = "score-band-pill pill-amber";
        }
        if (rSubEl) rSubEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Trợ lý Miss Nguyệt đang chấm bài...`;
    } else if (status === "empty") {
        if (mainEl) {
            mainEl.className = "score-num score-num-text text-amber";
            mainEl.innerHTML = `<span id="score-writing-words">0</span><small> từ</small>`;
        }
        if (bandEl) {
            bandEl.textContent = "CHƯA LÀM";
            bandEl.className = "score-band-pill band-empty";
        }
        if (subEl) {
            subEl.innerHTML = `Quy đổi VSTEP: <strong>0.0 / 10</strong>`;
        }
        if (rScoreEl) rScoreEl.textContent = `0 từ`;
        if (rBandEl) {
            rBandEl.textContent = "CHƯA LÀM";
            rBandEl.className = "score-band-pill band-empty";
        }
        if (rSubEl) rSubEl.textContent = `Quy đổi VSTEP: 0.0 / 10 • Có tab Bài giải B1/B2`;
    } else {
        if (mainEl) {
            mainEl.className = "score-num score-num-text text-amber";
            mainEl.innerHTML = `<span id="score-writing-words">${totalWords}</span><small> từ</small>`;
        }
        if (bandEl) {
            bandEl.textContent = "2 Tasks";
            bandEl.className = "score-band-pill pill-amber";
        }
        if (subEl) {
            subEl.innerHTML = `So sánh bài viết &amp; Bài mẫu B1/B2`;
        }
        if (rScoreEl) rScoreEl.textContent = `${totalWords} từ`;
        if (rBandEl) {
            rBandEl.textContent = "2 Tasks";
            rBandEl.className = "score-band-pill pill-amber";
        }
        if (rSubEl) rSubEl.textContent = `Xem nhận xét & Bài giải mẫu B1/B2`;
    }
}

function initWritingGraderForCurrentTest(totalWritingWords) {
    state.writingGraderBundle = null;
    state.writingGraderError = false;
    state.writingGraderHost = document.createElement("div");
    state.writingGraderHost.id = "mocktest-writing-grader-host";
    state.writingGraderHost.style.marginBottom = "18px";

    if (!window.VstepAIGrader || !state.testData || !state.testData.writing) {
        updateWritingOverviewCard(null, totalWritingWords, "fallback");
        return;
    }

    const parts = state.testData.writing.parts || [];
    const p1 = parts.find(p => p.partId === 1) || parts[0];
    const p2 = parts.find(p => p.partId === 2) || parts[1];
    const essay1 = (state.answers.writing["1"] || "").trim();
    const essay2 = (state.answers.writing["2"] || "").trim();
    const w1Count = essay1 ? essay1.split(/\s+/).filter(Boolean).length : 0;
    const w2Count = essay2 ? essay2.split(/\s+/).filter(Boolean).length : 0;

    if (w1Count < 10 && w2Count < 10) {
        updateWritingOverviewCard(null, totalWritingWords, "empty");
    } else {
        updateWritingOverviewCard(null, totalWritingWords, "loading");
    }

    window.VstepAIGrader.mountFullMock(state.writingGraderHost, {
        prompt1: p1 ? stripHtmlForPrompt(p1.prompt) : "",
        essay1: essay1,
        prompt2: p2 ? stripHtmlForPrompt(p2.prompt) : "",
        essay2: essay2,
        onResult: (bundle) => {
            state.writingGraderBundle = bundle;
            state.writingGraderError = false;
            updateWritingOverviewCard(bundle, totalWritingWords, "graded");
            if (!state.isTeacher && window.VstepStudentManager) {
                window.VstepStudentManager.patchWritingScore(bundle);
            }
            document.querySelectorAll(".wr-offline-eval-block").forEach(el => {
                el.style.display = "none";
            });
        },
        onError: () => {
            state.writingGraderError = true;
            updateWritingOverviewCard(null, totalWritingWords, "fallback");
            document.querySelectorAll(".wr-offline-eval-block").forEach(el => {
                el.style.display = "block";
            });
        }
    });
}

function evaluateWritingResponse(text, minWords) {
    const clean = String(text || "").trim();
    if (!clean) {
        return {
            badge: "Chưa làm bài",
            badgeCls: "eval-empty",
            tf: `Chưa có nội dung bài viết (Yêu cầu tối thiểu ${minWords} từ).`,
            org: "Chưa có bố cục đoạn văn.",
            voc: "Chưa có dữ liệu từ vựng để đánh giá.",
            gra: "Chưa có câu văn để phân tích."
        };
    }
    const words = clean.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const paras = clean.split(/\n+/).map(p => p.trim()).filter(Boolean);
    const sentences = clean.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, "")).filter(Boolean));
    const lexicalRatio = words.length ? Math.round((uniqueWords.size / words.length) * 100) : 0;
    const avgSentLen = sentences.length ? Math.round(wordCount / sentences.length) : wordCount;
    const linkers = ["first", "second", "however", "moreover", "furthermore", "therefore", "in addition", "finally", "in conclusion", "because", "although", "for example", "to begin with", "on the other hand"];
    const lowerText = clean.toLowerCase();
    const usedLinkers = linkers.filter(l => lowerText.includes(l));

    const metWords = wordCount >= minWords;
    const tf = metWords
        ? `Đạt yêu cầu độ dài (${wordCount}/${minWords} từ). Hãy đối chiếu đủ các ý yêu cầu của đề với Bài mẫu bên phải.`
        : `Chưa đủ độ dài tối thiểu (${wordCount}/${minWords} từ — cần viết thêm ít nhất ${minWords - wordCount} từ).`;
    const org = paras.length >= 3
        ? `Bố cục rõ ràng gồm ${paras.length} đoạn văn; đã sử dụng ${usedLinkers.length} từ nối (${usedLinkers.slice(0, 4).join(", ") || "cơ bản"}).`
        : `Hiện chỉ có ${paras.length} đoạn văn — nên chia tối thiểu 3–4 đoạn (Mở bài, Thân bài, Kết bài) để ghi điểm Organization.`;
    const voc = `Sử dụng ${uniqueWords.size} từ vựng không trùng lặp (tỉ lệ đa dạng ~${lexicalRatio}%). Tham khảo hộp Từ vựng hữu ích để nâng cấp cụm từ B1/B2.`;
    const gra = `Bài viết gồm ${sentences.length} câu (trung bình ~${avgSentLen} từ/câu). ${avgSentLen >= 12 ? "Độ dài câu tốt, có sử dụng câu ghép/câu phức." : "Câu còn hơi ngắn, nên kết hợp thêm mệnh đề quan hệ hoặc liên từ."}`;

    let badge = "Cần cải thiện";
    let badgeCls = "eval-warn";
    if (metWords && paras.length >= 3 && lexicalRatio >= 45) {
        badge = "Hoàn thành tốt";
        badgeCls = "eval-good";
    } else if (metWords) {
        badge = "Đạt yêu cầu cơ bản";
        badgeCls = "eval-ok";
    }
    return { badge, badgeCls, tf, org, voc, gra };
}

// Clean leftover Google Form lines (embedded questions/options/Feedback) in Listening translations
function cleanListeningTranslationText(rawText) {
    if (!rawText) return "";
    const lines = String(rawText).replace(/\r\n/g, "\n").split("\n");
    const kept = [];
    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        // Stop at trailing multiple-choice option blocks (A. ... followed by B. ...)
        if (/^A\.\s+/.test(trimmed) && i + 1 < lines.length && /^B\.\s+/.test(lines[i + 1].trim())) {
            break;
        }
        if (/^Feedback$/i.test(trimmed)) continue;
        if (/^\d{1,2}\.\s+.+\*\s*$/.test(trimmed)) continue;
        kept.push(lines[i]);
    }
    return kept.join("\n").trim();
}

// Reflow hard-wrapped PDF line breaks into full-width paragraphs while preserving headers, dividers & speaker turns
function reflowListeningBlocks(rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    const blocks = [];
    const dividerRe = /^(Full Transcript:?|Toàn bộ Transcript:?|CONVERSATION:?|TALK\s*\d*:?)$/i;
    const headerRe = /^(Đáp án nằm ở|Giải thích đáp án)/i;
    const speakerRe = /^([A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9\s.'-]{0,24}):\s+/;

    let forceNewPara = true;
    for (let i = 0; i < lines.length; i++) {
        const t = lines[i].trim();
        if (!t) {
            forceNewPara = true;
            continue;
        }
        if (headerRe.test(t) && blocks.length === 0) {
            blocks.push({ type: "header", text: t });
            forceNewPara = false;
            continue;
        }
        if (dividerRe.test(t)) {
            blocks.push({ type: "divider", text: t });
            forceNewPara = true;
            continue;
        }

        const prev = blocks[blocks.length - 1];
        const isSpeaker = speakerRe.test(t) && !/^\d{1,2}:\d{2}/.test(t) && !/^https?:/i.test(t);

        // Join wrapped continuation lines of the top "Đáp án nằm ở..." block until a divider or speaker line
        if (prev && prev.type === "header" && !forceNewPara && !isSpeaker) {
            prev.text += " " + t;
            continue;
        }

        if (forceNewPara || !prev || prev.type !== "para" || isSpeaker) {
            blocks.push({ type: "para", text: t });
            forceNewPara = false;
        } else {
            prev.text += " " + t;
        }
    }

    // Normalize whitespace inside brackets/angles after joining wrapped lines
    blocks.forEach(b => {
        b.text = b.text
            .replace(/\[\s+/g, "[")
            .replace(/\s+\]/g, "]")
            .replace(/<\s+/g, "<")
            .replace(/\s+>/g, ">")
            .replace(/\s{2,}/g, " ")
            .trim();
    });
    return blocks;
}

// Highlight matching clues inside plain text (case-insensitive, smart-quote & space tolerant)
function highlightCluesInPlainText(plainText, clues) {
    if (!plainText) return "";
    if (!clues || !clues.length) return escapeHtmlSafe(plainText);

    const normalizeChar = (ch) => {
        if (ch === "’" || ch === "‘" || ch === "`") return "'";
        if (ch === "“" || ch === "”") return '"';
        if (ch === "—" || ch === "–") return "-";
        return ch.toLowerCase();
    };

    // Build normalized string with index mapping back to original plainText
    let normStr = "";
    const mapIdx = [];
    let lastWasSpace = false;
    for (let i = 0; i < plainText.length; i++) {
        const ch = plainText[i];
        if (/\s/.test(ch)) {
            if (!lastWasSpace && normStr.length > 0) {
                normStr += " ";
                mapIdx.push(i);
                lastWasSpace = true;
            }
        } else {
            normStr += normalizeChar(ch);
            mapIdx.push(i);
            lastWasSpace = false;
        }
    }

    const normSimple = (s) =>
        String(s || "")
            .replace(/[‘’`]/g, "'")
            .replace(/[“”]/g, '"')
            .replace(/[—–]/g, "-")
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();

    const ranges = [];
    for (const rawClue of clues) {
        const parts = normSimple(rawClue)
            .split(/\s*\.\.\.\s*/)
            .map(s => s.replace(/^[.,;:\s]+|[.,;:\s]+$/g, "").trim())
            .filter(s => s.length >= 10);

        let matchedAnyPart = false;
        for (const seg of parts) {
            const pos = normStr.indexOf(seg);
            if (pos !== -1) {
                const origStart = mapIdx[pos];
                const endPos = Math.min(mapIdx.length - 1, pos + seg.length - 1);
                const origEnd = mapIdx[endPos] + 1;
                ranges.push([origStart, origEnd]);
                matchedAnyPart = true;
            }
        }

        // Fuzzy sentence fallback when wording differs slightly (e.g. traveling vs travelling, punctuation)
        if (!matchedAnyPart) {
            const clueWords = normSimple(rawClue)
                .replace(/[^a-z0-9à-ỹ\s']/gi, " ")
                .split(/\s+/)
                .filter(w => w.length >= 4);
            if (clueWords.length >= 3) {
                const sentRe = /[^.!?]+[.!?]?/g;
                let m;
                let best = null;
                while ((m = sentRe.exec(plainText)) !== null) {
                    const sentNorm = normSimple(m[0]);
                    if (sentNorm.length < 15) continue;
                    let hits = 0;
                    for (const w of clueWords) {
                        if (sentNorm.includes(w)) hits++;
                    }
                    const ratio = hits / clueWords.length;
                    if ((ratio >= 0.5 && hits >= 3) || hits >= 5) {
                        if (!best || ratio > best.ratio || (ratio === best.ratio && hits > best.hits)) {
                            best = { start: m.index, end: m.index + m[0].length, ratio, hits };
                        }
                    }
                }
                if (best) {
                    // Trim leading whitespace from matched sentence span
                    let s = best.start;
                    let e = best.end;
                    while (s < e && /\s/.test(plainText[s])) s++;
                    while (e > s && /\s/.test(plainText[e - 1])) e--;
                    if (e > s) ranges.push([s, e]);
                }
            }
        }
    }

    if (!ranges.length) return escapeHtmlSafe(plainText);

    // Merge overlapping ranges
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
        const last = merged[merged.length - 1];
        if (ranges[i][0] <= last[1]) {
            last[1] = Math.max(last[1], ranges[i][1]);
        } else {
            merged.push(ranges[i]);
        }
    }

    let html = "";
    let cursor = 0;
    for (const [start, end] of merged) {
        if (start > cursor) html += escapeHtmlSafe(plainText.slice(cursor, start));
        html += `<mark class="lr-key-highlight">${escapeHtmlSafe(plainText.slice(start, end))}</mark>`;
        cursor = end;
    }
    if (cursor < plainText.length) html += escapeHtmlSafe(plainText.slice(cursor));
    return html;
}

// Render paragraph text with bold speaker labels and bold highlighted evidence ([...], <...>, or matched clues)
function renderListeningParagraphHTML(text, qId, fallbackClues) {
    let speakerHtml = "";
    let bodyText = text;
    const spMatch = bodyText.match(/^([A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9\s.'-]{0,24}:)(\s+)/);
    if (spMatch && !/^\d{1,2}:\d{2}/.test(bodyText) && !/^https?:/i.test(bodyText)) {
        speakerHtml = `<strong class="lr-speaker">${escapeHtmlSafe(spMatch[1])}</strong> `;
        bodyText = bodyText.slice(spMatch[0].length);
    }

    const markerRe = /(?:\((\d{1,2})\)\s*)?(?:\[([^\]]+)\]|<([^<>]{4,})>)/g;
    if (markerRe.test(bodyText)) {
        markerRe.lastIndex = 0;
        let out = "";
        let lastIdx = 0;
        let hasMatchedTarget = false;
        let m;
        while ((m = markerRe.exec(bodyText)) !== null) {
            if (m.index > lastIdx) {
                out += escapeHtmlSafe(bodyText.slice(lastIdx, m.index));
            }
            const num = m[1] ? parseInt(m[1], 10) : null;
            const inner = (m[2] || m[3] || "").trim();
            const isTarget = !qId || !num || num === Number(qId);
            if (isTarget) {
                hasMatchedTarget = true;
                out += `<mark class="lr-key-highlight">${escapeHtmlSafe(inner)}</mark>`;
            } else {
                out += escapeHtmlSafe(inner);
            }
            lastIdx = markerRe.lastIndex;
        }
        if (lastIdx < bodyText.length) {
            out += escapeHtmlSafe(bodyText.slice(lastIdx));
        }
        if (hasMatchedTarget) {
            return speakerHtml + out;
        }
    }

    return speakerHtml + highlightCluesInPlainText(bodyText, fallbackClues);
}

// Extract quoted English clues (and optional Vietnamese clue) from the top "Đáp án nằm ở..." header
function extractCluesFromHeader(headerText) {
    const enClues = [];
    const viClues = [];
    if (!headerText) return { enClues, viClues };

    // Quoted strings "..." or “...”
    for (const m of headerText.matchAll(/["“]([^"”]{6,})["”]/g)) {
        enClues.push(m[1].trim());
    }
    // Bracket/angle clues inside header: (9) [ EN ] - (9) [ VI ] or (9) < EN > - (9) < VI >
    const bracketMatches = [...headerText.matchAll(/(?:\[([^\]]{6,})\]|<([^<>]{6,})>)/g)].map(m => (m[1] || m[2] || "").trim());
    if (bracketMatches.length >= 1) enClues.push(bracketMatches[0]);
    if (bracketMatches.length >= 2) viClues.push(bracketMatches[1]);

    // Parenthesized Vietnamese translation after English quote in Test 02 P1/P3: "(Tôi sẽ lấy bằng...)"
    for (const m of headerText.matchAll(/\(([^()]{10,})\)/g)) {
        const inner = m[1].trim();
        if (/[à-ỹđ]/i.test(inner)) viClues.push(inner);
    }
    return { enClues, viClues };
}

function formatListeningTranscriptHTML(rawText, qId = null) {
    if (!rawText) return "";
    const blocks = reflowListeningBlocks(rawText);
    const headerBlock = blocks.find(b => b.type === "header");
    const { enClues } = extractCluesFromHeader(headerBlock ? headerBlock.text : "");

    return blocks.map(b => {
        if (b.type === "header") {
            const cleanHeader = b.text
                .replace(/(?:\(\d{1,2}\)\s*)?\[([^\]]+)\]/g, '“$1”')
                .replace(/(?:\(\d{1,2}\)\s*)?<([^<>]{4,})>/g, '“$1”');
            return `<div class="lr-evidence-highlight"><i class="fa-solid fa-highlighter"></i> <span>${escapeHtmlSafe(cleanHeader)}</span></div>`;
        }
        if (b.type === "divider") {
            return `<div class="lr-transcript-divider">${escapeHtmlSafe(b.text)}</div>`;
        }
        return `<p class="lr-transcript-line">${renderListeningParagraphHTML(b.text, qId, enClues)}</p>`;
    }).join("");
}

function formatListeningTranslationHTML(rawVi, rawEn = "", qId = null) {
    if (!rawVi) return "";
    const cleaned = cleanListeningTranslationText(rawVi);
    const enBlocks = reflowListeningBlocks(rawEn || "");
    const enHeader = enBlocks.find(b => b.type === "header");
    const { viClues } = extractCluesFromHeader(enHeader ? enHeader.text : "");

    const blocks = reflowListeningBlocks(cleaned);
    return blocks.map(b => {
        if (b.type === "divider") {
            return `<div class="lr-transcript-divider">${escapeHtmlSafe(b.text)}</div>`;
        }
        return `<p class="lr-transcript-vi-line">${renderListeningParagraphHTML(b.text, qId, viClues)}</p>`;
    }).join("");
}

// Extract concise per-question evidence quote (English + Vietnamese) for Part 2 & Part 3 questions
function buildQuestionEvidenceOnlyHTML(q) {
    const enBlocks = reflowListeningBlocks(q.transcript || "");
    const headerBlock = enBlocks.find(b => b.type === "header");
    let enQuote = "";
    let viQuote = "";

    if (headerBlock) {
        const h = headerBlock.text;
        // Format 1: Đáp án nằm ở : (9) [EN] - (9) [VI]  or  (9) <EN> - (9) <VI>
        const brMatches = [...h.matchAll(/(?:\[([^\]]{4,})\]|<([^<>]{4,})>)/g)].map(m => (m[1] || m[2] || "").trim());
        if (brMatches.length >= 1) {
            enQuote = brMatches[0];
            if (brMatches.length >= 2) viQuote = brMatches[1];
        } else {
            // Format 2: Đáp án nằm ở: "EN" -> VI  or  "EN" (VI)
            const qMatches = [...h.matchAll(/["“]([^"”]{4,})["”]/g)].map(m => m[1].trim());
            if (qMatches.length >= 1) {
                enQuote = qMatches.join(" ... ");
            }
            const arrowIdx = h.indexOf("->");
            if (arrowIdx !== -1) {
                viQuote = h.slice(arrowIdx + 2).trim();
            } else {
                const parenMatch = h.match(/\(([^()]{8,})\)\s*$/);
                if (parenMatch && /[à-ỹđ]/i.test(parenMatch[1])) {
                    viQuote = parenMatch[1].trim();
                }
            }
        }
    }

    // Fallback (e.g. Test 01 Part 3 Q26-Q35 where evidence is inline as (26) [...]):
    if (!enQuote && q.transcript) {
        const numRe = new RegExp(`\\(${q.id}\\)\\s*(?:\\[([^\\]]+)\\]|<([^<>]{4,})>)`);
        const mEn = String(q.transcript).match(numRe);
        if (mEn) enQuote = (mEn[1] || mEn[2] || "").trim();
    }
    if (!viQuote && q.transcriptTranslation) {
        const numRe = new RegExp(`\\(${q.id}\\)\\s*(?:\\[([^\\]]+)\\]|<([^<>]{4,})>)`);
        const mVi = String(q.transcriptTranslation).match(numRe);
        if (mVi) viQuote = (mVi[1] || mVi[2] || "").trim();
    }

    if (!enQuote && !viQuote) return "";

    return `
        <div class="lr-q-evidence-card">
            <div class="lr-q-evidence-head">
                <i class="fa-solid fa-highlighter"></i>
                <span>TRÍCH DẪN ĐÁP ÁN TỪ AUDIO (CÂU ${q.id})</span>
            </div>
            ${enQuote ? `<div class="lr-q-evidence-en"><mark class="lr-key-highlight">“${escapeHtmlSafe(enQuote)}”</mark></div>` : ""}
            ${viQuote ? `<div class="lr-q-evidence-vi"><i class="fa-solid fa-arrow-right-long"></i> ${escapeHtmlSafe(viQuote)}</div>` : ""}
        </div>
    `;
}

// Highlight multiple labeled clues [{ qId, clue }] in a shared Full Transcript (for Test 03 Part 2/3)
function highlightMultiLabeledClues(plainText, labeledClues) {
    if (!plainText) return "";
    if (!labeledClues || !labeledClues.length) return escapeHtmlSafe(plainText);

    const normalizeChar = (ch) => {
        if (ch === "’" || ch === "‘" || ch === "`") return "'";
        if (ch === "“" || ch === "”") return '"';
        if (ch === "—" || ch === "–") return "-";
        return ch.toLowerCase();
    };

    let normStr = "";
    const mapIdx = [];
    let lastWasSpace = false;
    for (let i = 0; i < plainText.length; i++) {
        const ch = plainText[i];
        if (/\s/.test(ch)) {
            if (!lastWasSpace && normStr.length > 0) {
                normStr += " ";
                mapIdx.push(i);
                lastWasSpace = true;
            }
        } else {
            normStr += normalizeChar(ch);
            mapIdx.push(i);
            lastWasSpace = false;
        }
    }

    const normSimple = (s) =>
        String(s || "")
            .replace(/[‘’`]/g, "'")
            .replace(/[“”]/g, '"')
            .replace(/[—–]/g, "-")
            .replace(/\s+/g, " ")
            .trim()
            .toLowerCase();

    const ranges = [];
    for (const item of labeledClues) {
        const parts = normSimple(item.clue)
            .split(/\s*\.\.\.\s*/)
            .map(s => s.replace(/^[.,;:\s]+|[.,;:\s]+$/g, "").trim())
            .filter(s => s.length >= 10);

        let matched = false;
        for (const seg of parts) {
            const pos = normStr.indexOf(seg);
            if (pos !== -1) {
                const origStart = mapIdx[pos];
                const endPos = Math.min(mapIdx.length - 1, pos + seg.length - 1);
                const origEnd = mapIdx[endPos] + 1;
                ranges.push({ start: origStart, end: origEnd, qId: item.qId });
                matched = true;
            }
        }

        if (!matched) {
            const clueWords = normSimple(item.clue)
                .replace(/[^a-z0-9à-ỹ\s']/gi, " ")
                .split(/\s+/)
                .filter(w => w.length >= 4);
            if (clueWords.length >= 3) {
                const sentRe = /[^.!?]+[.!?]?/g;
                let m;
                let best = null;
                while ((m = sentRe.exec(plainText)) !== null) {
                    const sentNorm = normSimple(m[0]);
                    if (sentNorm.length < 15) continue;
                    let hits = 0;
                    for (const w of clueWords) {
                        if (sentNorm.includes(w)) hits++;
                    }
                    const ratio = hits / clueWords.length;
                    if ((ratio >= 0.5 && hits >= 3) || hits >= 5) {
                        if (!best || ratio > best.ratio || (ratio === best.ratio && hits > best.hits)) {
                            best = { start: m.index, end: m.index + m[0].length, ratio, hits };
                        }
                    }
                }
                if (best) {
                    let s = best.start;
                    let e = best.end;
                    while (s < e && /\s/.test(plainText[s])) s++;
                    while (e > s && /\s/.test(plainText[e - 1])) e--;
                    if (e > s) ranges.push({ start: s, end: e, qId: item.qId });
                }
            }
        }
    }

    if (!ranges.length) return escapeHtmlSafe(plainText);

    ranges.sort((a, b) => a.start - b.start);
    const merged = [{ start: ranges[0].start, end: ranges[0].end, qIds: [ranges[0].qId] }];
    for (let i = 1; i < ranges.length; i++) {
        const last = merged[merged.length - 1];
        if (ranges[i].start <= last.end) {
            last.end = Math.max(last.end, ranges[i].end);
            if (!last.qIds.includes(ranges[i].qId)) last.qIds.push(ranges[i].qId);
        } else {
            merged.push({ start: ranges[i].start, end: ranges[i].end, qIds: [ranges[i].qId] });
        }
    }

    let html = "";
    let cursor = 0;
    for (const r of merged) {
        if (r.start > cursor) html += escapeHtmlSafe(plainText.slice(cursor, r.start));
        const pinLabel = r.qIds.map(id => `Câu ${id}`).join(", ");
        html += `<mark class="lr-key-highlight"><span class="lr-q-pin">${pinLabel}</span> ${escapeHtmlSafe(plainText.slice(r.start, r.end))}</mark>`;
        cursor = r.end;
    }
    if (cursor < plainText.length) html += escapeHtmlSafe(plainText.slice(cursor));
    return html;
}

// Render ONE shared Full Transcript (EN or VI) highlighting ALL questions of a Conversation/Talk group
function formatSharedGroupBodyHTML(rawText, groupQuestions, isVietnamese = false) {
    if (!rawText) return "";
    const cleaned = isVietnamese ? cleanListeningTranslationText(rawText) : rawText;
    const blocks = reflowListeningBlocks(cleaned).filter(b => b.type === "para");

    // Collect labeled clues from all questions in this group for fallback matching (Test 03)
    const labeledClues = [];
    if (!isVietnamese) {
        groupQuestions.forEach(q => {
            const qBlocks = reflowListeningBlocks(q.transcript || "");
            const hdr = qBlocks.find(b => b.type === "header");
            if (hdr) {
                const { enClues } = extractCluesFromHeader(hdr.text);
                enClues.forEach(clue => labeledClues.push({ qId: q.id, clue }));
            }
        });
    } else {
        groupQuestions.forEach(q => {
            const qBlocks = reflowListeningBlocks(q.transcript || "");
            const hdr = qBlocks.find(b => b.type === "header");
            if (hdr) {
                const { viClues } = extractCluesFromHeader(hdr.text);
                viClues.forEach(clue => labeledClues.push({ qId: q.id, clue }));
            }
        });
    }

    const cls = isVietnamese ? "lr-transcript-vi-line" : "lr-transcript-line";
    return blocks.map(b => {
        let speakerHtml = "";
        let bodyText = b.text;
        const spMatch = bodyText.match(/^([A-ZÀ-Ỹ][A-Za-zÀ-ỹ0-9\s.'-]{0,24}:)(\s+)/);
        if (spMatch && !/^\d{1,2}:\d{2}/.test(bodyText) && !/^https?:/i.test(bodyText)) {
            speakerHtml = `<strong class="lr-speaker">${escapeHtmlSafe(spMatch[1])}</strong> `;
            bodyText = bodyText.slice(spMatch[0].length);
        }

        const markerRe = /(?:\((\d{1,2})\)\s*)?(?:\[([^\]]+)\]|<([^<>]{4,})>)/g;
        if (markerRe.test(bodyText)) {
            markerRe.lastIndex = 0;
            let out = "";
            let lastIdx = 0;
            let m;
            while ((m = markerRe.exec(bodyText)) !== null) {
                if (m.index > lastIdx) out += escapeHtmlSafe(bodyText.slice(lastIdx, m.index));
                const num = m[1] ? parseInt(m[1], 10) : null;
                const inner = (m[2] || m[3] || "").trim();
                const pin = num ? `<span class="lr-q-pin">Câu ${num}</span> ` : "";
                out += `<mark class="lr-key-highlight">${pin}${escapeHtmlSafe(inner)}</mark>`;
                lastIdx = markerRe.lastIndex;
            }
            if (lastIdx < bodyText.length) out += escapeHtmlSafe(bodyText.slice(lastIdx));
            return `<p class="${cls}">${speakerHtml}${out}</p>`;
        }

        return `<p class="${cls}">${speakerHtml}${highlightMultiLabeledClues(bodyText, labeledClues)}</p>`;
    }).join("");
}

function buildSharedGroupTranscriptDOM(audioInfo, groupQuestions) {
    if (!groupQuestions || !groupQuestions.length) return null;
    const firstQ = groupQuestions[0];
    const lastQ = groupQuestions[groupQuestions.length - 1];
    const baseQ = groupQuestions.find(q => q.transcript && q.transcript.trim()) || firstQ;
    const baseViQ = groupQuestions.find(q => q.transcriptTranslation && q.transcriptTranslation.trim()) || firstQ;
    const boxId = `shared-full-transcript-${audioInfo.id || firstQ.id}`;

    const enHTML = formatSharedGroupBodyHTML(baseQ.transcript || "", groupQuestions, false);
    const viHTML = baseViQ.transcriptTranslation
        ? formatSharedGroupBodyHTML(baseViQ.transcriptTranslation, groupQuestions, true)
        : "";

    const wrap = document.createElement("div");
    wrap.className = "lr-shared-transcript-card";
    wrap.innerHTML = `
        <div class="lr-shared-transcript-header">
            <div class="lr-shared-title-group">
                <span class="lr-shared-badge"><i class="fa-solid fa-file-lines"></i> FULL TRANSCRIPT</span>
                <h4>${escapeHtmlSafe(audioInfo.title || `Đoạn nghe (Câu ${firstQ.id}–${lastQ.id})`)} <small>(Câu ${firstQ.id}–${lastQ.id})</small></h4>
            </div>
            <div class="lr-shared-header-right">
                <span class="legend-pill"><i class="fa-solid fa-highlighter"></i> Phần in đậm tô vàng = Chứa đáp án</span>
                <button type="button" class="lr-shared-toggle-btn" onclick="toggleSharedGroupTranscript('${boxId}', this)">
                    <span>Thu gọn</span> <i class="fa-solid fa-chevron-up"></i>
                </button>
            </div>
        </div>
        <div id="${boxId}" class="lr-shared-transcript-body">
            <div class="lr-transcript-en">${enHTML}</div>
            ${viHTML ? `
            <div class="lr-transcript-vi-box">
                <div class="lr-block-tag tag-emerald"><i class="fa-solid fa-earth-asia"></i> Bản dịch tiếng Việt đầy đủ (${escapeHtmlSafe(audioInfo.title || `Câu ${firstQ.id}–${lastQ.id}`)})</div>
                <div class="lr-transcript-vi-text">${viHTML}</div>
            </div>` : ""}
        </div>
    `;
    return wrap;
}

window.toggleSharedGroupTranscript = function(boxId, btnEl) {
    const box = document.getElementById(boxId);
    if (!box) return;
    const isHidden = box.style.display === "none";
    box.style.display = isHidden ? "block" : "none";
    if (btnEl) {
        const span = btnEl.querySelector("span");
        const icon = btnEl.querySelector("i");
        if (span) span.textContent = isHidden ? "Thu gọn" : "Xem Full Transcript";
        if (icon) icon.className = isHidden ? "fa-solid fa-chevron-up" : "fa-solid fa-chevron-down";
    }
};

async function submitExam(silent = false) {
    // 1. Stop global timer interval
    if (state.globalInterval) {
        clearInterval(state.globalInterval);
        state.globalInterval = null;
    }
    
    // Stop listening audios & wait for any active speaking recording to finish saving!
    stopListeningAudio();
    await finalizeSpeakingRecording();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    
    // Remove scroll lock if it was active
    document.body.classList.remove("lock-scroll");
    
    // 2. Save final answers to IndexedDB
    await VstepDB.saveAnswers(state.testId, state.answers);
    
    // 3. Score calculation
    let listScore = 0, listAnswered = 0;
    let readScore = 0, readAnswered = 0;
    
    state.testData.listening.forEach(part => {
        part.questions.forEach(q => {
            const userAns = state.answers.listening[q.id];
            if (userAns) listAnswered++;
            if (userAns === q.correctAnswer) listScore++;
        });
    });
    
    state.testData.reading.parts.forEach(part => {
        part.questions.forEach(q => {
            const userAns = state.answers.reading[q.id];
            if (userAns) readAnswered++;
            if (userAns === q.correctAnswer) readScore++;
        });
    });

    const w1 = (state.answers.writing["1"] || "").trim();
    const w2 = (state.answers.writing["2"] || "").trim();
    const totalWritingWords =
        (w1 ? w1.split(/\s+/).filter(Boolean).length : 0) +
        (w2 ? w2.split(/\s+/).filter(Boolean).length : 0);

    // Count saved speaking recordings
    let spkRecCount = 0;
    try {
        const blobs = await Promise.all([
            getSavedSpeakingBlob(state.testId, 1),
            getSavedSpeakingBlob(state.testId, 2),
            getSavedSpeakingBlob(state.testId, 3)
        ]);
        blobs.forEach(b => { if (b && b.size > 0) spkRecCount++; });
    } catch (e) {}

    const listBand = getVstepBandInfo(listScore, 35, listAnswered);
    const readBand = getVstepBandInfo(readScore, 40, readAnswered);
    
    // 4. Update results dashboard overview cards
    DOM.scoreListeningVal.textContent = listScore;
    DOM.scoreReadingVal.textContent = readScore;
    const lVstepEl = document.getElementById("score-listening-vstep");
    const rVstepEl = document.getElementById("score-reading-vstep");
    const lBandEl = document.getElementById("score-listening-band");
    const rBandEl = document.getElementById("score-reading-band");
    const wWordsEl = document.getElementById("score-writing-words");
    const sRecsEl = document.getElementById("score-speaking-recs");

    if (lVstepEl) lVstepEl.textContent = `${listBand.score10} / 10`;
    if (rVstepEl) rVstepEl.textContent = `${readBand.score10} / 10`;
    if (lBandEl) {
        lBandEl.textContent = listBand.badge;
        lBandEl.className = `score-band-pill ${listBand.cls}`;
    }
    if (rBandEl) {
        rBandEl.textContent = readBand.badge;
        rBandEl.className = `score-band-pill ${readBand.cls}`;
    }
    if (wWordsEl) wWordsEl.textContent = totalWritingWords;
    if (sRecsEl) sRecsEl.textContent = spkRecCount;
    initWritingGraderForCurrentTest(totalWritingWords);
    
    // Set submit time & exam duration
    const now = new Date();
    const submitTimeText = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')} - ${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()}`;
    const resSubmitEl = document.getElementById("result-submit-time");
    if (resSubmitEl) resSubmitEl.textContent = submitTimeText;

    let durationText = "Chế độ xem nhanh";
    if (state.examStartTime) {
        const diffSec = Math.max(1, Math.floor((Date.now() - state.examStartTime) / 1000));
        const mins = Math.floor(diffSec / 60);
        const secs = diffSec % 60;
        durationText = mins > 0 ? `${mins} phút ${secs.toString().padStart(2, "0")} giây` : `${secs} giây`;
    }

    // Store report summary & enter in-exam Review Mode
    state.isReviewMode = true;
    state.lastReportSummary = {
        listScore,
        listAnswered,
        listBand,
        readScore,
        readAnswered,
        readBand,
        totalWritingWords,
        spkRecCount,
        durationText,
        submitTimeText
    };

    // 5. Stay directly on the Exam Screen in Review Mode (inline answers on Listening/Reading + dedicated Bài giải tab on Writing/Speaking)
    DOM.prepScreen.classList.remove("active");
    DOM.resultScreen.classList.remove("active");
    DOM.examScreen.classList.add("active");

    applyTeacherModeUI();
    applyReviewModeHeaderUI();

    const targetSkill = state.activeSkill || "listening";
    const targetPart = state.activePart || 1;
    loadSkillPart(targetSkill, targetPart);

    // 6. Display official PHIẾU BÁO KẾT QUẢ modal immediately on top of the graded exam
    openExamReportModal();

    // 7. Sync student submission to Teacher Student Management Dashboard (Firebase + Local backup)
    if (!state.isTeacher && window.VstepStudentManager) {
        window.VstepStudentManager.recordSubmission({
            studentName: state.candidateName || "Học viên",
            studentClass: state.candidateClass || "—",
            testId: state.testId,
            testTitle: state.testData ? state.testData.title : state.testId,
            submitTimeText,
            durationText,
            tabSwitchCount: state.tabSwitchCount || 0,
            tabSwitchLog: (state.tabSwitchLog || []).slice(-20),
            listScore,
            listAnswered,
            listVstep: listBand.score10,
            listBand: listBand.badge,
            readScore,
            readAnswered,
            readVstep: readBand.score10,
            readBand: readBand.badge,
            writingWords: totalWritingWords,
            essay1: w1,
            essay2: w2,
            speakingRecCount: spkRecCount,
            answersListening: { ...(state.answers.listening || {}) },
            answersReading: { ...(state.answers.reading || {}) }
        });
    }

    if (!silent) {
        showToast("Đã nộp bài! Xem Phiếu Báo Kết Quả và đối chiếu trực tiếp trên đề thi.", "success");
    }
}

// Helper: Escape plain text safely for HTML
function escapeHtmlSafe(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// Helper: Render a single B1/B2 Speaking answer box (Miss Nguyet SPEAKING MOCK TESTS flagship style)
function formatSpeakingParagraphsHTML(rawHtml) {
    const parts = String(rawHtml || "").trim().split(/\n{2,}/).map(s => s.trim()).filter(Boolean);
    if (parts.length <= 1) return String(rawHtml || "").trim();
    return parts.map(p => `<p class="spk-para">${p}</p>`).join("");
}

function buildSpeakingLevelBox(level, htmlText, viText) {
    const isB1 = level === "b1";
    const badgeLabel = isB1 ? "B1 LEVEL" : "B2 LEVEL";
    const levelClass = isB1 ? "spk-level-b1" : "spk-level-b2";
    const badgeClass = isB1 ? "b1" : "b2";
    const accentColor = isB1 ? "#0284c7" : "#15803d";
    const plainWords = String(htmlText || "").replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;

    return `
        <div class="spk-level-box ${levelClass}" data-level="${level}">
            <div class="spk-level-top">
                <div class="spk-level-badges">
                    <span class="spk-level-badge ${badgeClass}">${badgeLabel}</span>
                    <span class="spk-wc-pill">${plainWords} từ</span>
                </div>
                <button type="button" class="spk-tts-btn" onclick="playMockTestTTS(this)">
                    <i class="fa-solid fa-volume-high"></i> <span>Nghe đọc mẫu</span>
                </button>
            </div>
            <div class="spk-level-text">${formatSpeakingParagraphsHTML(htmlText)}</div>
            ${viText ? `
            <div class="spk-trans-wrap">
                <button type="button" class="spk-trans-toggle" style="color:${accentColor};" onclick="toggleSpkTranslation(this)">
                    <i class="fa-solid fa-language"></i> <span>Vietnamese meaning</span> <i class="fa-solid fa-chevron-down spk-chevron"></i>
                </button>
                <div class="spk-trans-body" style="display:none;">${formatSpeakingParagraphsHTML(viText)}</div>
            </div>` : ""}
        </div>
    `;
}

// Helper: Render structured Speaking Part Solution content (matching SPEAKING MOCK TESTS)
function buildSpeakingPartContentHTML(part) {
    const sd = part.solutionData;
    if (!sd) {
        return `<div class="model-solution-box">${part.solution || "Chưa có bài mẫu."}</div>`;
    }
    if (sd.type === "part1") {
        return sd.topics.map(topic => `
            <div class="spk-topic-card">
                <div class="spk-topic-header">
                    <i class="fa-solid ${topic.icon || "fa-comments"}"></i>
                    <span>${topic.title}</span>
                    <span class="spk-topic-vi">(${topic.titleVi})</span>
                </div>
                <div class="spk-questions-list">
                    ${topic.questions.map(item => `
                        <div class="spk-q-item">
                            <div class="spk-q-title">
                                <span>${item.q}</span>
                                <span class="spk-q-vi">(${item.qVi})</span>
                            </div>
                            <div class="spk-levels-stack">
                                ${buildSpeakingLevelBox("b1", item.b1, item.b1Vi)}
                                ${buildSpeakingLevelBox("b2", item.b2, item.b2Vi)}
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        `).join("");
    }
    if (sd.type === "part2") {
        const vocabHTML = (sd.vocab && sd.vocab.length) ? `
            <div class="spk-vocab-card">
                <div class="spk-vocab-header"><i class="fa-solid fa-bookmark"></i> TỪ VỰNG GHI ĐIỂM (KEY VOCABULARY)</div>
                <div class="spk-vocab-grid">
                    ${sd.vocab.map(([en, vi]) => `
                        <div class="spk-vocab-pill">
                            <strong>${en}</strong>
                            <span>${vi}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        ` : "";
        return `
            <div class="spk-topic-card">
                <div class="spk-topic-header">
                    <i class="fa-solid fa-circle-info"></i>
                    <span>SITUATION</span>
                    <span class="spk-topic-vi">(tình huống)</span>
                </div>
                <div class="spk-situation-banner">
                    ${sd.situationEn ? `<p class="spk-situation-en">${sd.situationEn}</p>` : ""}
                    <p class="spk-situation-vi">(${sd.situationVi})</p>
                    <div class="spk-situation-meta" style="margin-top: 10px; margin-bottom: 0;">
                        <span class="spk-chosen-badge"><i class="fa-solid fa-star"></i> Phương án gợi ý: ${sd.chosenOption}</span>
                    </div>
                </div>

                <div class="spk-topic-header" style="margin-top: 20px;">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <span>SAMPLE ANSWERS</span>
                    <span class="spk-topic-vi">(gợi ý bài mẫu chuẩn B1 &amp; B2)</span>
                </div>
                <div class="spk-levels-stack">
                    ${buildSpeakingLevelBox("b1", sd.b1, sd.b1Vi)}
                    ${buildSpeakingLevelBox("b2", sd.b2, sd.b2Vi)}
                </div>
                ${vocabHTML}
            </div>
        `;
    }
    if (sd.type === "part3") {
        const ideasListEn = (sd.ideasEn || []).map(x => `<li>${x}</li>`).join("");
        const ideasListVi = (sd.ideasVi || []).map(x => `<li>${x}</li>`).join("");
        const followupsHTML = (sd.followups && sd.followups.length) ? `
            <div class="spk-topic-card" style="margin-top: 20px;">
                <div class="spk-topic-header spk-followup-header">
                    <i class="fa-solid fa-circle-question"></i>
                    <span>FOLLOW-UP QUESTIONS</span>
                    <span class="spk-topic-vi">(câu hỏi mở rộng)</span>
                </div>
                <div class="spk-questions-list">
                    ${sd.followups.map(item => `
                        <div class="spk-q-item">
                            <div class="spk-q-title">
                                <span>${item.q}</span>
                                <span class="spk-q-vi">(${item.qVi})</span>
                            </div>
                            <div class="spk-levels-stack">
                                ${buildSpeakingLevelBox("b1", item.b1, item.b1Vi)}
                                ${buildSpeakingLevelBox("b2", item.b2, item.b2Vi)}
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        ` : "";
        return `
            <div class="spk-topic-card">
                <div class="spk-topic-header">
                    <i class="fa-solid fa-chart-line"></i>
                    <span>TOPIC DEVELOPMENT</span>
                    <span class="spk-topic-vi">(phát triển chủ đề)</span>
                </div>
                <div class="spk-situation-banner spk-topic-dev-box">
                    ${sd.topicEn ? `<div class="spk-situation-en"><strong>Topic:</strong> ${sd.topicEn}</div>` : ""}
                    ${ideasListEn ? `
                    <ul class="spk-mindmap-bullets">
                        ${ideasListEn}
                        ${sd.ownIdeaEn ? `<li><em>[your own idea: ${sd.ownIdeaEn}]</em></li>` : ""}
                    </ul>` : ""}
                    <div class="spk-situation-vi" style="margin-top: 8px;">
                        (Chủ đề: ${sd.topicVi})
                        ${ideasListVi ? `
                        <ul class="spk-mindmap-bullets bullets-vi">
                            ${ideasListVi}
                            ${sd.ownIdeaVi ? `<li><em>[ý riêng: ${sd.ownIdeaVi}]</em></li>` : ""}
                        </ul>` : ""}
                    </div>
                    <div class="spk-part3-tip">
                        <i class="fa-solid fa-lightbulb"></i> Lưu ý: Thí sinh có thể phát triển ý riêng của mình hoặc không cần phát triển ý riêng vẫn đạt điểm tối đa nếu phát triển 3 nhánh chính xuất sắc.
                    </div>
                </div>

                <div class="spk-topic-header" style="margin-top: 20px;">
                    <i class="fa-solid fa-graduation-cap"></i>
                    <span>SAMPLE ANSWERS</span>
                    <span class="spk-topic-vi">(gợi ý bài mẫu chuẩn B1 &amp; B2)</span>
                </div>
                <div class="spk-levels-stack">
                    ${buildSpeakingLevelBox("b1", sd.b1, sd.b1Vi)}
                    ${buildSpeakingLevelBox("b2", sd.b2, sd.b2Vi)}
                </div>
            </div>
            ${followupsHTML}
        `;
    }
    return "";
}

// ==========================================================================
// 12A. LISTENING RESULT VIEW (Ref: LISTENING MOCK TESTS)
// ==========================================================================
function renderListeningResultView(body) {
    let totalCorrect = 0, totalWrong = 0, totalSkip = 0;
    const partStats = state.testData.listening.map(part => {
        let c = 0, w = 0, s = 0;
        part.questions.forEach(q => {
            const ua = state.answers.listening[q.id];
            if (!ua) s++;
            else if (ua === q.correctAnswer) c++;
            else w++;
        });
        totalCorrect += c;
        totalWrong += w;
        totalSkip += s;
        return { partId: part.partId, title: part.title, total: part.questions.length, correct: c, wrong: w, skip: s };
    });

    const band = getVstepBandInfo(totalCorrect, 35, totalCorrect + totalWrong);
    const acc = Math.round((totalCorrect / 35) * 100);

    // 1. Official Listening Report Scorecard Banner + Part Breakdown
    const hero = document.createElement("div");
    hero.className = "lr-report-hero";
    hero.innerHTML = `
        <div class="lr-hero-main">
            <div class="lr-hero-score-block">
                <div class="lr-hero-eyebrow"><i class="fa-solid fa-headphones"></i> PHIẾU KẾT QUẢ KỸ NĂNG NGHE — ${state.testData.title}</div>
                <div class="lr-hero-score-row">
                    <div class="lr-score-big">${totalCorrect}<span>/35</span></div>
                    <div class="lr-score-vstep-box">
                        <div class="lr-vstep-num">${band.score10}<span>/10</span></div>
                        <div class="lr-vstep-lbl">Điểm quy đổi VSTEP</div>
                    </div>
                    <div class="lr-band-badge ${band.cls}">${band.label}</div>
                </div>
                <p class="lr-hero-sub">${band.sub}</p>
            </div>
            <div class="lr-hero-mini-stats">
                <div class="lr-stat-tile tile-acc"><span>Độ chính xác</span><strong>${acc}%</strong></div>
                <div class="lr-stat-tile tile-ok"><span>Câu đúng</span><strong>${totalCorrect}</strong></div>
                <div class="lr-stat-tile tile-err"><span>Câu sai</span><strong>${totalWrong}</strong></div>
                <div class="lr-stat-tile tile-skip"><span>Bỏ trống</span><strong>${totalSkip}</strong></div>
            </div>
        </div>
        <div class="lr-part-breakdown-grid">
            ${partStats.map(ps => {
                const pct = Math.round((ps.correct / ps.total) * 100);
                return `
                <button type="button" class="lr-part-stat-card" data-jump-lpart="${ps.partId}">
                    <div class="lr-part-stat-top">
                        <strong>Part ${ps.partId}</strong>
                        <span>${ps.correct}/${ps.total} câu đúng (${pct}%)</span>
                    </div>
                    <div class="lr-progress-track"><div class="lr-progress-fill" style="width:${pct}%;"></div></div>
                </button>`;
            }).join("")}
        </div>
    `;
    body.appendChild(hero);

    // 2. Part Tabs + Status Filter Bar
    const toolbar = document.createElement("div");
    toolbar.className = "lr-filter-toolbar";
    toolbar.innerHTML = `
        <div class="lr-part-tabs">
            <button type="button" class="lr-part-tab active" data-lpart="1">Part 1 (Q1–8)</button>
            <button type="button" class="lr-part-tab" data-lpart="2">Part 2 (Q9–20)</button>
            <button type="button" class="lr-part-tab" data-lpart="3">Part 3 (Q21–35)</button>
            <button type="button" class="lr-part-tab" data-lpart="all">Tất cả 35 câu</button>
        </div>
        <div class="lr-status-filters">
            <button type="button" class="lr-status-btn active" data-lfilter="all">Tất cả</button>
            <button type="button" class="lr-status-btn btn-f-wrong" data-lfilter="wrong"><i class="fa-solid fa-xmark"></i> Chỉ câu sai (${totalWrong + totalSkip})</button>
            <button type="button" class="lr-status-btn btn-f-correct" data-lfilter="correct"><i class="fa-solid fa-check"></i> Câu đúng (${totalCorrect})</button>
        </div>
    `;
    body.appendChild(toolbar);

    const contentArea = document.createElement("div");
    contentArea.className = "lr-questions-container";
    body.appendChild(contentArea);

    let activePartFilter = "1";
    let activeStatusFilter = "all";

    const renderListeningQuestionCard = (q) => {
        const userAns = state.answers.listening[q.id];
        const isCorrect = userAns === q.correctAnswer;
        const letters = ["A", "B", "C", "D"];

        const optionsHTML = q.options.map((opt, idx) => {
            const letter = letters[idx];
            const isKey = letter === q.correctAnswer;
            const isUserChoice = letter === userAns;
            let cls = "lr-option-item";
            let tag = "";
            if (isKey) {
                cls += " opt-correct";
                tag = `<span class="opt-tag tag-key"><i class="fa-solid fa-check"></i> Đáp án đúng</span>`;
            } else if (isUserChoice && !isKey) {
                cls += " opt-wrong";
                tag = `<span class="opt-tag tag-wrong"><i class="fa-solid fa-xmark"></i> Bạn chọn</span>`;
            }
            return `
                <div class="${cls}">
                    <span class="opt-letter">${letter}</span>
                    <span class="opt-text">${opt}</span>
                    ${tag}
                </div>
            `;
        }).join("");

        return `
            <div class="lr-q-card ${isCorrect ? "q-is-correct" : "q-is-wrong"}">
                <div class="lr-q-header">
                    <div class="lr-q-title-wrap">
                        <span class="lr-q-num">Câu ${q.id}</span>
                        <div class="lr-q-prompt">${q.question}</div>
                    </div>
                    <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                        <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i> ${isCorrect ? "Chính xác" : (userAns ? "Chưa đúng" : "Bỏ trống")}
                    </span>
                </div>

                <div class="lr-options-grid">${optionsHTML}</div>

                ${q.translation ? `
                <div class="lr-translation-block">
                    <div class="lr-block-tag tag-blue"><i class="fa-solid fa-language"></i> Bản Dịch Câu Hỏi</div>
                    <p>Câu ${q.id}. ${q.translation}</p>
                </div>` : ""}

                <div class="lr-transcript-panel">
                    <button type="button" class="lr-transcript-toggle" onclick="toggleResultTranscript(${q.id}, this)">
                        <i class="fa-solid fa-file-lines"></i>
                        <span>Xem Transcript &amp; Dẫn chứng từ audio (Câu ${q.id})</span>
                        <i class="fa-solid fa-chevron-down lr-chev"></i>
                    </button>
                    <div id="transcript-box-${q.id}" class="lr-transcript-body" style="display:none;">
                        <div class="lr-transcript-legend">
                            <span><i class="fa-solid fa-headphones"></i> Transcript &amp; Dẫn chứng:</span>
                            <span class="legend-pill"><i class="fa-solid fa-highlighter"></i> Dòng nổi bật = Chứa đáp án</span>
                        </div>
                        <div class="lr-transcript-en">${formatListeningTranscriptHTML(q.transcript, q.id)}</div>
                        ${q.transcriptTranslation ? `
                        <div class="lr-transcript-vi-box">
                            <div class="lr-block-tag tag-emerald"><i class="fa-solid fa-earth-asia"></i> Bản dịch tiếng Việt</div>
                            <div class="lr-transcript-vi-text">${formatListeningTranslationHTML(q.transcriptTranslation, q.transcript, q.id)}</div>
                        </div>` : ""}
                    </div>
                </div>
            </div>
        `;
    };

    const drawListeningParts = () => {
        contentArea.innerHTML = "";
        const partsToShow = activePartFilter === "all"
            ? state.testData.listening
            : state.testData.listening.filter(p => String(p.partId) === activePartFilter);

        let renderedCount = 0;
        partsToShow.forEach(part => {
            const section = document.createElement("div");
            section.className = "lr-part-section";

            if (part.audioFiles && part.audioFiles.length > 0) {
                let partHtml = `<h4 class="result-part-heading heading-violet"><i class="fa-solid fa-layer-group"></i> ${part.title.toUpperCase()}</h4>`;
                let hasAnyInPart = false;
                part.audioFiles.forEach((af, idx) => {
                    const nextAf = part.audioFiles[idx + 1];
                    const endQ = nextAf ? nextAf.qStart : 999;
                    const qs = part.questions.filter(q => q.id >= af.qStart && q.id < endQ).filter(q => {
                        const isOk = state.answers.listening[q.id] === q.correctAnswer;
                        if (activeStatusFilter === "wrong") return !isOk;
                        if (activeStatusFilter === "correct") return isOk;
                        return true;
                    });
                    if (qs.length === 0) return;
                    hasAnyInPart = true;
                    renderedCount += qs.length;
                    partHtml += `
                        <div class="lr-audio-group">
                            <div class="lr-replay-bar">
                                <div class="lr-replay-label">
                                    <i class="fa-solid fa-volume-high"></i>
                                    <strong>Nghe lại ${af.title}</strong>
                                    <span>(Tự do tua &amp; đối chiếu transcript)</span>
                                </div>
                                <audio controls preload="none" src="${encodeURI(af.url)}"></audio>
                            </div>
                            ${qs.map(renderListeningQuestionCard).join("")}
                        </div>
                    `;
                });
                if (hasAnyInPart) {
                    section.innerHTML = partHtml;
                    contentArea.appendChild(section);
                }
            } else {
                const qs = part.questions.filter(q => {
                    const isOk = state.answers.listening[q.id] === q.correctAnswer;
                    if (activeStatusFilter === "wrong") return !isOk;
                    if (activeStatusFilter === "correct") return isOk;
                    return true;
                });
                if (qs.length > 0) {
                    renderedCount += qs.length;
                    section.innerHTML = `
                        <h4 class="result-part-heading heading-violet"><i class="fa-solid fa-layer-group"></i> ${part.title.toUpperCase()}</h4>
                        <div class="lr-replay-bar">
                            <div class="lr-replay-label">
                                <i class="fa-solid fa-volume-high"></i>
                                <strong>Nghe lại Audio ${part.title}</strong>
                                <span>(Tự do tua &amp; đối chiếu từng câu)</span>
                            </div>
                            <audio controls preload="none" src="${encodeURI(part.audioUrl)}"></audio>
                        </div>
                        ${qs.map(renderListeningQuestionCard).join("")}
                    `;
                    contentArea.appendChild(section);
                }
            }
        });

        if (renderedCount === 0) {
            contentArea.innerHTML = `<div class="lr-empty-state"><i class="fa-solid fa-circle-check"></i> Không có câu hỏi nào thuộc bộ lọc này!</div>`;
        }
    };

    toolbar.querySelectorAll(".lr-part-tab").forEach(btn => {
        btn.onclick = () => {
            toolbar.querySelectorAll(".lr-part-tab").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activePartFilter = btn.dataset.lpart;
            drawListeningParts();
        };
    });
    toolbar.querySelectorAll(".lr-status-btn").forEach(btn => {
        btn.onclick = () => {
            toolbar.querySelectorAll(".lr-status-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeStatusFilter = btn.dataset.lfilter;
            drawListeningParts();
        };
    });
    hero.querySelectorAll("[data-jump-lpart]").forEach(card => {
        card.onclick = () => {
            const pId = card.dataset.jumpLpart;
            const tabBtn = toolbar.querySelector(`.lr-part-tab[data-lpart="${pId}"]`);
            if (tabBtn) tabBtn.click();
            toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
        };
    });

    drawListeningParts();
}

// ==========================================================================
// 12B. READING RESULT VIEW (Ref: READING MOCK TESTS)
// ==========================================================================
function renderReadingResultView(body) {
    let totalCorrect = 0, totalWrong = 0, totalSkip = 0;
    const passageStats = state.testData.reading.parts.map((part, idx) => {
        let c = 0, w = 0, s = 0;
        part.questions.forEach(q => {
            const ua = state.answers.reading[q.id];
            if (!ua) s++;
            else if (ua === q.correctAnswer) c++;
            else w++;
        });
        totalCorrect += c;
        totalWrong += w;
        totalSkip += s;
        return {
            partId: part.partId || (idx + 1),
            title: part.title || `Reading Passage ${idx + 1}`,
            qRange: `Q${part.questions[0].id}–${part.questions[part.questions.length - 1].id}`,
            total: part.questions.length,
            correct: c,
            wrong: w,
            skip: s
        };
    });

    const band = getVstepBandInfo(totalCorrect, 40, totalCorrect + totalWrong);
    const acc = Math.round((totalCorrect / 40) * 100);

    // 1. Flagship Reading Hero Scorecard (identical spirit to READING MOCK TESTS)
    const heroCard = document.createElement("div");
    heroCard.className = "rr-hero-card";
    heroCard.innerHTML = `
        <div class="rr-hero-icon"><i class="fa-solid fa-trophy"></i></div>
        <h3>KẾT QUẢ KỸ NĂNG ĐỌC — ${state.testData.title}</h3>
        <div class="rr-score-big">${totalCorrect}<span> / 40</span></div>
        <div class="rr-band-tag ${band.cls}">${band.badge} • Quy đổi VSTEP: ${band.score10}/10</div>
        <p class="rr-hero-feedback">${band.sub}</p>
        <div class="rr-stats-grid">
            <div class="rr-stat-box">
                <div class="rr-stat-label">Tỉ lệ chính xác</div>
                <div class="rr-stat-val" style="color:#60a5fa;">${acc}%</div>
            </div>
            <div class="rr-stat-box">
                <div class="rr-stat-label">Số câu đúng</div>
                <div class="rr-stat-val" style="color:#34d399;">${totalCorrect}</div>
            </div>
            <div class="rr-stat-box">
                <div class="rr-stat-label">Số câu sai</div>
                <div class="rr-stat-val" style="color:#f87171;">${totalWrong}</div>
            </div>
            <div class="rr-stat-box">
                <div class="rr-stat-label">Chưa trả lời</div>
                <div class="rr-stat-val" style="color:#cbd5e1;">${totalSkip}</div>
            </div>
        </div>
    `;
    body.appendChild(heroCard);

    // 2. Passage Breakdown Card (4 passages with progress bars)
    const breakdownCard = document.createElement("div");
    breakdownCard.className = "rr-breakdown-card";
    breakdownCard.innerHTML = `
        <div class="rr-breakdown-title">
            <i class="fa-solid fa-chart-column"></i> Phân Tích Điểm Số Theo Từng Bài Đọc <small>(Bấm vào bài đọc để đối chiếu ngay bên dưới)</small>
        </div>
        <div class="rr-breakdown-grid">
            ${passageStats.map(ps => {
                const pct = Math.round((ps.correct / ps.total) * 100);
                const barColor = pct >= 70 ? "#10b981" : (pct >= 40 ? "#f59e0b" : "#ef4444");
                return `
                <button type="button" class="rr-passage-stat-item" data-jump-rpart="${ps.partId}">
                    <div class="rr-ps-head">
                        <strong>${ps.title}</strong>
                        <span class="rr-ps-range">${ps.qRange}</span>
                    </div>
                    <div class="rr-ps-bar-bg"><div class="rr-ps-bar-fill" style="width:${pct}%; background:${barColor};"></div></div>
                    <div class="rr-ps-footer">
                        <span>Đúng: <strong style="color:${barColor};">${ps.correct}/${ps.total}</strong></span>
                        <span>${pct}%</span>
                    </div>
                </button>`;
            }).join("")}
        </div>
    `;
    body.appendChild(breakdownCard);

    // 3. Split-Screen Side-by-Side Passage & Answers Comparison
    const splitHeader = document.createElement("div");
    splitHeader.className = "rr-split-toolbar";
    splitHeader.innerHTML = `
        <div class="rr-passage-tabs">
            ${passageStats.map((ps, idx) => `
                <button type="button" class="rr-passage-tab ${idx === 0 ? "active" : ""}" data-rpart="${ps.partId}">
                    Passage ${ps.partId} (${ps.qRange})
                </button>
            `).join("")}
        </div>
        <div class="lr-status-filters">
            <button type="button" class="lr-status-btn active" data-rfilter="all">Tất cả 10 câu</button>
            <button type="button" class="lr-status-btn btn-f-wrong" data-rfilter="wrong"><i class="fa-solid fa-xmark"></i> Chỉ câu sai</button>
        </div>
    `;
    body.appendChild(splitHeader);

    const splitContainer = document.createElement("div");
    splitContainer.className = "rr-split-review-grid";
    body.appendChild(splitContainer);

    let activeRPart = passageStats[0].partId;
    let activeRFilter = "all";

    const drawReadingSplit = () => {
        const part = state.testData.reading.parts.find(p => p.partId === activeRPart) || state.testData.reading.parts[0];
        const letters = ["A", "B", "C", "D"];

        const qPaletteHTML = part.questions.map(q => {
            const ua = state.answers.reading[q.id];
            const cls = !ua ? "pal-skip" : (ua === q.correctAnswer ? "pal-ok" : "pal-wrong");
            return `<button type="button" class="rr-q-chip ${cls}" data-scroll-rq="${q.id}">${q.id}</button>`;
        }).join("");

        const filteredQs = part.questions.filter(q => {
            if (activeRFilter === "wrong") return state.answers.reading[q.id] !== q.correctAnswer;
            return true;
        });

        const questionsHTML = filteredQs.length > 0 ? filteredQs.map(q => {
            const userAns = state.answers.reading[q.id];
            const isCorrect = userAns === q.correctAnswer;
            const optsHtml = q.options.map((opt, idx) => {
                const letter = letters[idx];
                const isKey = letter === q.correctAnswer;
                const isUser = letter === userAns;
                let cls = "lr-option-item";
                let tag = "";
                if (isKey) {
                    cls += " opt-correct";
                    tag = `<span class="opt-tag tag-key"><i class="fa-solid fa-check"></i> Đáp án đúng</span>`;
                } else if (isUser && !isKey) {
                    cls += " opt-wrong";
                    tag = `<span class="opt-tag tag-wrong"><i class="fa-solid fa-xmark"></i> Bạn chọn</span>`;
                }
                return `
                    <div class="${cls}">
                        <span class="opt-letter">${letter}</span>
                        <span class="opt-text">${opt}</span>
                        ${tag}
                    </div>
                `;
            }).join("");

            return `
                <div class="lr-q-card ${isCorrect ? "q-is-correct" : "q-is-wrong"}" id="rr-q-card-${q.id}">
                    <div class="lr-q-header">
                        <div class="lr-q-title-wrap">
                            <span class="lr-q-num">Câu ${q.id}</span>
                            <div class="lr-q-prompt">${q.question}</div>
                        </div>
                        <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                            <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i> ${isCorrect ? "Đúng" : (userAns ? "Sai" : "Bỏ trống")}
                        </span>
                    </div>
                    <div class="lr-options-grid lr-options-single-col">${optsHtml}</div>
                </div>
            `;
        }).join("") : `<div class="lr-empty-state"><i class="fa-solid fa-circle-check"></i> Xuất sắc! Bạn không sai câu nào trong bài đọc này.</div>`;

        splitContainer.innerHTML = `
            <div class="rr-passage-pane">
                <div class="rr-pane-header">
                    <i class="fa-solid fa-book-open"></i> <span>ĐỐI CHIẾU BÀI ĐỌC: ${(part.title || ("PASSAGE " + part.partId)).toUpperCase()}</span>
                </div>
                <div class="rr-passage-body">${part.passage}</div>
            </div>
            <div class="rr-questions-pane">
                <div class="rr-pane-header rr-pane-header-q">
                    <span><i class="fa-solid fa-list-check"></i> ĐÁP ÁN CHI TIẾT</span>
                    <div class="rr-q-palette">${qPaletteHTML}</div>
                </div>
                <div class="rr-questions-body">${questionsHTML}</div>
            </div>
        `;

        splitContainer.querySelectorAll("[data-scroll-rq]").forEach(chip => {
            chip.onclick = () => {
                const target = document.getElementById(`rr-q-card-${chip.dataset.scrollRq}`);
                if (target) target.scrollIntoView({ behavior: "smooth", block: "nearest" });
            };
        });
    };

    splitHeader.querySelectorAll(".rr-passage-tab").forEach(btn => {
        btn.onclick = () => {
            splitHeader.querySelectorAll(".rr-passage-tab").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeRPart = parseInt(btn.dataset.rpart, 10);
            drawReadingSplit();
        };
    });
    splitHeader.querySelectorAll("[data-rfilter]").forEach(btn => {
        btn.onclick = () => {
            splitHeader.querySelectorAll("[data-rfilter]").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeRFilter = btn.dataset.rfilter;
            drawReadingSplit();
        };
    });
    breakdownCard.querySelectorAll("[data-jump-rpart]").forEach(btn => {
        btn.onclick = () => {
            const pId = btn.dataset.jumpRpart;
            const tab = splitHeader.querySelector(`.rr-passage-tab[data-rpart="${pId}"]`);
            if (tab) tab.click();
            splitHeader.scrollIntoView({ behavior: "smooth", block: "start" });
        };
    });

    drawReadingSplit();
}

// ==========================================================================
// 12C. WRITING RESULT VIEW (Ref: WRITING MOCK TESTS)
// ==========================================================================
function renderWritingResultView(body) {
    const parts = state.testData.writing.parts;

    // 0. Trợ lý Miss Nguyệt Writing Grader (Full Mock Test: Task 1 + Task 2)
    if (window.VstepAIGrader) {
        if (!state.writingGraderHost) {
            const w1 = (state.answers.writing["1"] || "").trim();
            const w2 = (state.answers.writing["2"] || "").trim();
            const totalW = (w1 ? w1.split(/\s+/).filter(Boolean).length : 0) + (w2 ? w2.split(/\s+/).filter(Boolean).length : 0);
            initWritingGraderForCurrentTest(totalW);
        }
        if (state.writingGraderHost) {
            body.appendChild(state.writingGraderHost);
        }
    }

    // Task Switcher Tabs + Print Action Bar (matching WRITING MOCK TESTS)
    const topBar = document.createElement("div");
    topBar.className = "wr-top-bar";
    topBar.innerHTML = `
        <div class="wr-task-tabs">
            ${parts.map((p, idx) => `
                <button type="button" class="wr-task-tab ${idx === 0 ? "active" : ""}" data-wtask="${p.partId}">
                    <i class="fa-solid ${p.partId === 1 ? "fa-envelope-open-text" : "fa-file-pen"}"></i>
                    ${p.partId === 1 ? "TASK 01: LETTER WRITING" : "TASK 02: ESSAY WRITING"}
                </button>
            `).join("")}
        </div>
        <button type="button" class="wr-print-btn" onclick="window.print()">
            <i class="fa-solid fa-print"></i> In / Lưu PDF bài viết &amp; Bài giải
        </button>
    `;
    body.appendChild(topBar);

    const panelsWrap = document.createElement("div");
    panelsWrap.className = "wr-panels-wrap";
    body.appendChild(panelsWrap);

    parts.forEach((part, idx) => {
        const rawResponse = (state.answers.writing[part.partId.toString()] || "").trim();
        const wordCount = rawResponse ? rawResponse.split(/\s+/).filter(Boolean).length : 0;
        const minWords = part.partId === 1 ? 120 : 250;
        const evalData = evaluateWritingResponse(rawResponse, minWords);
        const commentKey = `vstep_writing_teacher_comment_${state.testId}_t${part.partId}`;
        const savedComment = localStorage.getItem(commentKey) || "";

        const stripForCount = (html) => String(html || "").replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
        const b1Words = stripForCount(part.solutionB1);
        const b2Words = stripForCount(part.solutionB2);

        const panel = document.createElement("div");
        panel.className = "wr-task-panel";
        panel.id = `wr-panel-task-${part.partId}`;
        panel.style.display = idx === 0 ? "flex" : "none";

        panel.innerHTML = `
            <!-- Prompt Box -->
            <div class="wr-card wr-prompt-card">
                <h4 class="wr-card-title"><i class="fa-solid fa-file-signature"></i> ĐỀ BÀI — ${part.title.toUpperCase()}</h4>
                <div class="wr-prompt-body">${part.prompt}</div>
            </div>

            <!-- System Evaluation & Teacher Comments (Ref: WRITING MOCK TESTS) -->
            <div class="wr-card wr-eval-card">
                <div class="wr-offline-eval-block" style="display:${window.VstepAIGrader && !state.writingGraderError ? "none" : "block"};">
                    <div class="wr-eval-head">
                        <h4 class="wr-card-title"><i class="fa-solid fa-chart-simple"></i> ĐÁNH GIÁ NHANH CỦA HỆ THỐNG (DỰ PHÒNG)</h4>
                        <span class="wr-eval-badge ${evalData.badgeCls}">${evalData.badge}</span>
                    </div>
                    <div class="wr-eval-grid">
                        <div><strong>• Task Fulfillment:</strong> <span>${evalData.tf}</span></div>
                        <div><strong>• Organization:</strong> <span>${evalData.org}</span></div>
                        <div><strong>• Vocabulary:</strong> <span>${evalData.voc}</span></div>
                        <div><strong>• Grammar:</strong> <span>${evalData.gra}</span></div>
                    </div>
                </div>
                <div class="wr-teacher-comment-box">
                    <h4 class="wr-card-title"><i class="fa-solid fa-comment-dots"></i> NHẬN XÉT CỦA GIÁO VIÊN / GHI CHÚ SỬA BÀI</h4>
                    <textarea class="wr-comment-input" id="wr-comment-t${part.partId}" placeholder="Nhập nhận xét chi tiết của giáo viên hoặc ghi chú rút kinh nghiệm tại đây...">${escapeHtmlSafe(savedComment)}</textarea>
                    <button type="button" class="wr-save-comment-btn" data-save-wcomment="${part.partId}">
                        <i class="fa-solid fa-floppy-disk"></i> Lưu nhận xét
                    </button>
                </div>
            </div>

            <!-- 2-Column Side-by-Side Comparison: Student Work vs Model Answer -->
            <div class="wr-split-grid">
                <!-- Left: Student Work -->
                <div class="wr-col">
                    <div class="wr-col-header wr-col-student">
                        <span><i class="fa-solid fa-pen"></i> BÀI LÀM CỦA BẠN</span>
                        <span class="word-count-pill ${wordCount >= minWords ? "wc-good" : "wc-low"}">${wordCount} / ${minWords}+ từ</span>
                    </div>
                    <div class="wr-student-work-box ${rawResponse ? "" : "is-empty"}">${rawResponse ? escapeHtmlSafe(rawResponse) : "Bạn chưa nhập nội dung cho phần thi này."}</div>
                </div>

                <!-- Right: Model Answer B1 / B2 + Translation + Vocab -->
                <div class="wr-col">
                    <div class="wr-col-header wr-col-model">
                        <span><i class="fa-solid fa-graduation-cap"></i> BÀI GIẢI MẪU (MODEL ANSWER)</span>
                    </div>
                    <div class="wr-model-wrapper">
                        <div class="wr-level-bar">
                            <div class="wr-level-tabs">
                                <button type="button" class="wr-level-btn active-b1" data-wlevel="B1">🌟 B1 Level</button>
                                ${part.solutionB2 ? `<button type="button" class="wr-level-btn" data-wlevel="B2">🏆 B2 Level</button>` : ""}
                            </div>
                            <div class="wr-level-actions">
                                <button type="button" class="wr-trans-btn" data-wtoggle-trans="1">
                                    <i class="fa-solid fa-language"></i> <span>Xem bản dịch</span>
                                </button>
                                <span class="wr-model-wc">Số từ: <strong>${b1Words} từ</strong></span>
                            </div>
                        </div>

                        <div class="wr-model-box wr-box-b1" data-wmodel-body>${part.solutionB1 || ""}</div>
                        <div class="wr-model-trans-box" data-wtrans-body style="display:none;">
                            <div class="wr-trans-tag"><i class="fa-solid fa-language"></i> BẢN DỊCH TIẾNG VIỆT (<span data-wtrans-lvl>B1</span>)</div>
                            <div data-wtrans-text>${part.translationB1 || ""}</div>
                        </div>
                        <div class="wr-vocab-card" data-wvocab-wrap style="display:${part.vocabularyB1 ? "block" : "none"};">
                            <h5><i class="fa-solid fa-book-open"></i> TỪ VỰNG HỮU ÍCH (<span data-wvocab-lvl>B1</span>)</h5>
                            <div class="wr-vocab-content" data-wvocab-body>${part.vocabularyB1 || ""}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        panelsWrap.appendChild(panel);

        // Save comment listener
        const saveBtn = panel.querySelector(`[data-save-wcomment="${part.partId}"]`);
        if (saveBtn) {
            saveBtn.onclick = () => {
                const ta = document.getElementById(`wr-comment-t${part.partId}`);
                if (ta) {
                    localStorage.setItem(commentKey, ta.value);
                    showToast(`Đã lưu nhận xét cho Task ${part.partId}!`, "success");
                }
            };
        }

        // B1 / B2 switcher + Translation toggle inside this Task panel
        let currLvl = "B1";
        let transOpen = false;
        const modelBody = panel.querySelector("[data-wmodel-body]");
        const transBody = panel.querySelector("[data-wtrans-body]");
        const transText = panel.querySelector("[data-wtrans-text]");
        const transLvl = panel.querySelector("[data-wtrans-lvl]");
        const vocabWrap = panel.querySelector("[data-wvocab-wrap]");
        const vocabBody = panel.querySelector("[data-wvocab-body]");
        const vocabLvl = panel.querySelector("[data-wvocab-lvl]");
        const wcLabel = panel.querySelector(".wr-model-wc strong");
        const transBtn = panel.querySelector("[data-wtoggle-trans]");

        const refreshModel = () => {
            const isB1 = currLvl === "B1";
            modelBody.innerHTML = isB1 ? (part.solutionB1 || "") : (part.solutionB2 || "");
            modelBody.className = `wr-model-box ${isB1 ? "wr-box-b1" : "wr-box-b2"}`;
            transText.innerHTML = isB1 ? (part.translationB1 || "") : (part.translationB2 || "");
            transLvl.textContent = currLvl;
            const voc = isB1 ? part.vocabularyB1 : part.vocabularyB2;
            vocabWrap.style.display = voc ? "block" : "none";
            vocabBody.innerHTML = voc || "";
            vocabLvl.textContent = currLvl;
            wcLabel.textContent = `${isB1 ? b1Words : b2Words} từ`;
            transBody.style.display = transOpen ? "block" : "none";
            if (transBtn) {
                const sp = transBtn.querySelector("span");
                if (sp) sp.textContent = transOpen ? "Ẩn bản dịch" : "Xem bản dịch";
            }
        };

        panel.querySelectorAll(".wr-level-btn").forEach(btn => {
            btn.onclick = () => {
                currLvl = btn.dataset.wlevel;
                panel.querySelectorAll(".wr-level-btn").forEach(b => b.classList.remove("active-b1", "active-b2"));
                btn.classList.add(currLvl === "B1" ? "active-b1" : "active-b2");
                refreshModel();
            };
        });

        if (transBtn) {
            transBtn.onclick = () => {
                transOpen = !transOpen;
                refreshModel();
            };
        }
    });

    // Switch Task 1 / Task 2
    topBar.querySelectorAll(".wr-task-tab").forEach(tab => {
        tab.onclick = () => {
            topBar.querySelectorAll(".wr-task-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const tid = tab.dataset.wtask;
            panelsWrap.querySelectorAll(".wr-task-panel").forEach(p => {
                p.style.display = p.id === `wr-panel-task-${tid}` ? "flex" : "none";
            });
        };
    });
}

// ==========================================================================
// 12D. SPEAKING RESULT VIEW (Ref: SPEAKING MOCK TESTS — Review + 3-Tab Solution)
// ==========================================================================
function renderSpeakingResultView(body) {
    const parts = state.testData.speaking.parts;
    const noteKey = `vstep_speaking_self_note_${state.testId}`;
    const savedNote = localStorage.getItem(noteKey) || "";

    // 1. Review Section (2-Column: Recordings + Self/Teacher Notes — matching SPEAKING MOCK TESTS Screen 5)
    const reviewCard = document.createElement("div");
    reviewCard.className = "spk-review-shell";
    reviewCard.innerHTML = `
        <div class="spk-success-banner">
            <div class="spk-success-icon"><i class="fa-solid fa-microphone-lines"></i></div>
            <div>
                <h3>PHẦN THI NÓI — ${state.testData.title}</h3>
                <p>Nghe lại bản thu âm 3 phần nói của bạn và đối chiếu với bài giải chi tiết trình độ B1 &amp; B2 bên dưới.</p>
            </div>
        </div>

        <div class="spk-review-grid">
            <!-- Left: Recordings Playback & Download -->
            <div class="spk-recordings-panel">
                <h4><i class="fa-solid fa-headphones"></i> Nghe lại bài nói của bạn</h4>
                ${parts.map(p => {
                    const subName = p.partId === 1 ? "Social Interaction" : (p.partId === 2 ? "Solution Discussion" : "Topic Development");
                    return `
                    <div class="spk-recording-row">
                        <div class="spk-rec-meta">
                            <span class="spk-rec-badge">PART 0${p.partId}</span>
                            <span class="spk-rec-title">${subName}</span>
                        </div>
                        <div class="spk-rec-player-wrap" id="speaking-playback-container-${p.partId}">
                            <span class="text-muted" style="font-size:12.5px;"><i class="fa-solid fa-spinner animate-pulse"></i> Đang tải bản thu âm...</span>
                        </div>
                    </div>`;
                }).join("")}
            </div>

            <!-- Right: Self Assessment / Teacher Notes -->
            <div class="spk-notes-panel">
                <h4><i class="fa-solid fa-comment-medical"></i> ĐÁNH GIÁ CHUNG</h4>
                <label for="spk-self-note-input">Học viên tự đánh giá / Ghi chú nhận xét của Giáo viên:</label>
                <textarea id="spk-self-note-input" placeholder="Ghi nhận các lỗi phát âm, ngữ pháp, độ trôi chảy hoặc mức độ hoàn thành các ý...">${escapeHtmlSafe(savedNote)}</textarea>
                <button type="button" class="wr-save-comment-btn" id="btn-save-spk-note">
                    <i class="fa-solid fa-floppy-disk"></i> Lưu ghi chú đánh giá
                </button>
            </div>
        </div>
    `;
    body.appendChild(reviewCard);

    // Load saved recordings from cache/IndexedDB + attach Download links
    parts.forEach(part => {
        getSavedSpeakingBlob(state.testId, part.partId).then(blob => {
            const container = document.getElementById(`speaking-playback-container-${part.partId}`);
            if (!container) return;
            if (blob && blob.size > 0) {
                const audioUrl = URL.createObjectURL(blob);
                const ext = getAudioFileExtension(blob.type);
                container.innerHTML = `
                    <audio controls preload="metadata" src="${audioUrl}"></audio>
                    <a class="spk-rec-download" href="${audioUrl}" download="${state.testId}_Speaking_Part0${part.partId}.${ext}">
                        <i class="fa-solid fa-cloud-arrow-down"></i> Tải về
                    </a>
                `;
            } else {
                container.innerHTML = `<span class="spk-rec-empty"><i class="fa-solid fa-triangle-exclamation"></i> Chưa có bản thu âm cho phần này.</span>`;
            }
        });
    });

    const saveNoteBtn = reviewCard.querySelector("#btn-save-spk-note");
    if (saveNoteBtn) {
        saveNoteBtn.onclick = () => {
            const ta = document.getElementById("spk-self-note-input");
            if (ta) {
                localStorage.setItem(noteKey, ta.value);
                showToast("Đã lưu ghi chú đánh giá Speaking!", "success");
            }
        };
    }

    // 1B. Trợ lý Miss Nguyệt Speaking AI Grader (Part 1-3 · Hẹn trả sau 4 tiếng)
    mountSpeakingAiGraderPanel(body);

    // 2. Detailed Solution Card (3 Part Tabs + Level Filter + Download .doc — matching SPEAKING MOCK TESTS Screen 6)
    const solShell = document.createElement("div");
    solShell.className = "spk-solution-wrapper";
    solShell.innerHTML = `
        <div class="spk-solution-toolbar">
            <div class="spk-toolbar-title">
                <i class="fa-solid fa-book-open"></i> BÀI GIẢI CHI TIẾT SPEAKING (B1 &amp; B2)
            </div>
            <div class="spk-toolbar-right">
                <div class="spk-filter-pills">
                    <button type="button" class="spk-filter-btn active" data-filter="all" onclick="filterSpeakingLevel(this, 'all')">🔀 Cả B1 &amp; B2</button>
                    <button type="button" class="spk-filter-btn" data-filter="b1" onclick="filterSpeakingLevel(this, 'b1')">🌟 Chỉ B1</button>
                    <button type="button" class="spk-filter-btn" data-filter="b2" onclick="filterSpeakingLevel(this, 'b2')">🏆 Chỉ B2</button>
                </div>
                <button type="button" class="spk-export-btn" onclick="exportSpeakingSampleDoc()">
                    <i class="fa-solid fa-file-word"></i> Tải bài mẫu (.doc)
                </button>
            </div>
        </div>

        <div class="spk-part-tabs">
            <button type="button" class="spk-part-tab active" data-spart="1">PART 01: SOCIAL INTERACTION</button>
            <button type="button" class="spk-part-tab" data-spart="2">PART 02: SOLUTION DISCUSSION</button>
            <button type="button" class="spk-part-tab" data-spart="3">PART 03: TOPIC DEVELOPMENT</button>
        </div>

        <div class="spk-solution-body">
            ${parts.map((part, idx) => `
                <div class="spk-part-panel" data-spart-panel="${part.partId}" style="display:${idx === 0 ? "block" : "none"};">
                    <div class="spk-prompt-recap">
                        <div class="spk-prompt-recap-lbl"><i class="fa-solid fa-file-lines"></i> ĐỀ BÀI PART 0${part.partId}</div>
                        <div class="spk-prompt-recap-body">${part.prompt}</div>
                    </div>
                    ${buildSpeakingPartContentHTML(part)}
                </div>
            `).join("")}
        </div>
    `;
    body.appendChild(solShell);

    // Part 1 / Part 2 / Part 3 tab switching
    solShell.querySelectorAll(".spk-part-tab").forEach(tab => {
        tab.onclick = () => {
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
            solShell.querySelectorAll(".spk-part-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const pid = tab.dataset.spart;
            solShell.querySelectorAll(".spk-part-panel").forEach(p => {
                p.style.display = p.dataset.spartPanel === pid ? "block" : "none";
            });
        };
    });
}

// In-Exam Review Tab 1 for Speaking: Prompt + Playback of 3 Part recordings + Self/Teacher notes
function renderSpeakingPlaybackOnlyView(container, activePartId) {
    const parts = state.testData.speaking.parts;
    const activePart = parts.find(p => p.partId === activePartId) || parts[0];
    const noteKey = `vstep_speaking_self_note_${state.testId}`;
    const savedNote = localStorage.getItem(noteKey) || "";

    const shell = document.createElement("div");
    shell.className = "spk-review-shell";
    shell.innerHTML = `
        <div class="spk-prompt-recap" style="margin:18px 20px 0 20px;">
            <div class="spk-prompt-recap-lbl"><i class="fa-solid fa-file-lines"></i> ĐỀ THI ĐANG XEM — ${activePart.title.toUpperCase()}</div>
            <div class="spk-prompt-recap-body">${activePart.prompt}</div>
        </div>

        <div class="spk-review-grid">
            <div class="spk-recordings-panel">
                <h4><i class="fa-solid fa-headphones"></i> Nghe lại bài thu âm của bạn (3 Phần)</h4>
                ${parts.map(p => {
                    const subName = p.partId === 1 ? "Social Interaction" : (p.partId === 2 ? "Solution Discussion" : "Topic Development");
                    const isCurr = p.partId === activePartId;
                    return `
                    <div class="spk-recording-row ${isCurr ? "spk-rec-active" : ""}">
                        <div class="spk-rec-meta">
                            <span class="spk-rec-badge">PART 0${p.partId}</span>
                            <span class="spk-rec-title">${subName}</span>
                        </div>
                        <div class="spk-rec-player-wrap" id="inline-speaking-playback-${p.partId}">
                            <span class="text-muted" style="font-size:12.5px;"><i class="fa-solid fa-spinner animate-pulse"></i> Đang tải bản thu âm...</span>
                        </div>
                    </div>`;
                }).join("")}
            </div>

            <div class="spk-notes-panel">
                <h4><i class="fa-solid fa-comment-medical"></i> ĐÁNH GIÁ CHUNG</h4>
                <label for="inline-spk-self-note-input">Học viên tự đánh giá / Ghi chú nhận xét của Giáo viên:</label>
                <textarea id="inline-spk-self-note-input" placeholder="Ghi nhận các lỗi phát âm, ngữ pháp, độ trôi chảy hoặc mức độ hoàn thành các ý...">${escapeHtmlSafe(savedNote)}</textarea>
                <button type="button" class="wr-save-comment-btn" id="btn-save-inline-spk-note">
                    <i class="fa-solid fa-floppy-disk"></i> Lưu ghi chú đánh giá
                </button>
            </div>
        </div>
    `;
    container.appendChild(shell);

    parts.forEach(part => {
        getSavedSpeakingBlob(state.testId, part.partId).then(blob => {
            const box = document.getElementById(`inline-speaking-playback-${part.partId}`);
            if (!box) return;
            if (blob && blob.size > 0) {
                const audioUrl = URL.createObjectURL(blob);
                const ext = getAudioFileExtension(blob.type);
                box.innerHTML = `
                    <audio controls preload="metadata" src="${audioUrl}"></audio>
                    <a class="spk-rec-download" href="${audioUrl}" download="${state.testId}_Speaking_Part0${part.partId}.${ext}">
                        <i class="fa-solid fa-cloud-arrow-down"></i> Tải về
                    </a>
                `;
            } else {
                box.innerHTML = `<span class="spk-rec-empty"><i class="fa-solid fa-triangle-exclamation"></i> Chưa có bản thu âm cho phần này.</span>`;
            }
        });
    });

    const saveBtn = shell.querySelector("#btn-save-inline-spk-note");
    if (saveBtn) {
        saveBtn.onclick = () => {
            const ta = document.getElementById("inline-spk-self-note-input");
            if (ta) {
                localStorage.setItem(noteKey, ta.value);
                showToast("Đã lưu ghi chú đánh giá Speaking!", "success");
            }
        };
    }

    // Gắn khung nộp bài Speaking chấm AI (Part 1-3 · Hẹn trả sau 4 tiếng)
    mountSpeakingAiGraderPanel(container);
}

// In-Exam Review Tab 2 for Speaking: Dedicated BÀI GIẢI CHI TIẾT SPEAKING (B1 & B2)
function renderSpeakingSolutionOnlyView(container, activePartId) {
    const parts = state.testData.speaking.parts;
    const initPartId = activePartId || 1;

    const solShell = document.createElement("div");
    solShell.className = "spk-solution-wrapper";
    solShell.innerHTML = `
        <div class="spk-solution-toolbar">
            <div class="spk-toolbar-title">
                <i class="fa-solid fa-book-open"></i> BÀI GIẢI CHI TIẾT SPEAKING (B1 &amp; B2)
            </div>
            <div class="spk-toolbar-right">
                <div class="spk-filter-pills">
                    <button type="button" class="spk-filter-btn active" data-filter="all" onclick="filterSpeakingLevel(this, 'all')">🔀 Cả B1 &amp; B2</button>
                    <button type="button" class="spk-filter-btn" data-filter="b1" onclick="filterSpeakingLevel(this, 'b1')">🌟 Chỉ B1</button>
                    <button type="button" class="spk-filter-btn" data-filter="b2" onclick="filterSpeakingLevel(this, 'b2')">🏆 Chỉ B2</button>
                </div>
                <button type="button" class="spk-export-btn" onclick="exportSpeakingSampleDoc()">
                    <i class="fa-solid fa-file-word"></i> Tải bài mẫu (.doc)
                </button>
            </div>
        </div>

        <div class="spk-part-tabs">
            <button type="button" class="spk-part-tab ${initPartId === 1 ? "active" : ""}" data-spart="1">PART 01: SOCIAL INTERACTION</button>
            <button type="button" class="spk-part-tab ${initPartId === 2 ? "active" : ""}" data-spart="2">PART 02: SOLUTION DISCUSSION</button>
            <button type="button" class="spk-part-tab ${initPartId === 3 ? "active" : ""}" data-spart="3">PART 03: TOPIC DEVELOPMENT</button>
        </div>

        <div class="spk-solution-body">
            ${parts.map(part => `
                <div class="spk-part-panel" data-spart-panel="${part.partId}" style="display:${part.partId === initPartId ? "block" : "none"};">
                    ${buildSpeakingPartContentHTML(part)}
                </div>
            `).join("")}
        </div>
    `;
    container.appendChild(solShell);

    solShell.querySelectorAll(".spk-part-tab").forEach(tab => {
        tab.onclick = () => {
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
            solShell.querySelectorAll(".spk-part-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const pid = tab.dataset.spart;
            solShell.querySelectorAll(".spk-part-panel").forEach(p => {
                p.style.display = p.dataset.spartPanel === pid ? "block" : "none";
            });
        };
    });
}

// Download Speaking sample answers as Word (.doc) file (matching SPEAKING MOCK TESTS)
window.exportSpeakingSampleDoc = function() {
    if (!state.testData || !state.testData.speaking) return;
    const parts = state.testData.speaking.parts;
    let html = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word'>
        <head><meta charset='utf-8'><title>${state.testData.title} - Speaking Sample Answers</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b; }
            h1 { color: #be185d; text-align: center; }
            h2 { color: #1e40af; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 24px; }
            .b1 { color: #0284c7; font-weight: bold; }
            .b2 { color: #15803d; font-weight: bold; }
            .vi { color: #475569; font-style: italic; }
        </style></head><body>
        <h1>${state.testData.title} — BÀI GIẢI MẪU SPEAKING (B1 &amp; B2)</h1>
    `;
    parts.forEach(p => {
        const sd = p.solutionData;
        html += `<h2>${p.title}</h2>`;
        if (!sd) return;
        if (sd.type === "part1") {
            sd.topics.forEach(t => {
                html += `<h3>${t.title} (${t.titleVi})</h3>`;
                t.questions.forEach(q => {
                    html += `<p><strong>${q.q}</strong> <em>(${q.qVi})</em></p>`;
                    html += `<p><span class="b1">[B1]</span> ${q.b1}</p><p class="vi">→ ${q.b1Vi}</p>`;
                    html += `<p><span class="b2">[B2]</span> ${q.b2}</p><p class="vi">→ ${q.b2Vi}</p>`;
                });
            });
        } else if (sd.type === "part2") {
            html += `<p><strong>Tình huống:</strong> ${sd.situationVi}</p>`;
            html += `<p><strong>Phương án gợi ý:</strong> ${sd.chosenOption}</p>`;
            html += `<p><span class="b1">[B1 LEVEL]</span></p><p>${sd.b1.replace(/\n/g, "<br/>")}</p><p class="vi">${sd.b1Vi.replace(/\n/g, "<br/>")}</p>`;
            html += `<p><span class="b2">[B2 LEVEL]</span></p><p>${sd.b2.replace(/\n/g, "<br/>")}</p><p class="vi">${sd.b2Vi.replace(/\n/g, "<br/>")}</p>`;
        } else if (sd.type === "part3") {
            html += `<p><strong>Chủ đề:</strong> ${sd.topicVi}</p>`;
            html += `<p><span class="b1">[B1 LEVEL]</span></p><p>${sd.b1.replace(/\n/g, "<br/>")}</p><p class="vi">${sd.b1Vi.replace(/\n/g, "<br/>")}</p>`;
            html += `<p><span class="b2">[B2 LEVEL]</span></p><p>${sd.b2.replace(/\n/g, "<br/>")}</p><p class="vi">${sd.b2Vi.replace(/\n/g, "<br/>")}</p>`;
            html += `<h3>Follow-up Questions</h3>`;
            (sd.followups || []).forEach(q => {
                html += `<p><strong>${q.q}</strong> <em>(${q.qVi})</em></p>`;
                html += `<p><span class="b1">[B1]</span> ${q.b1}</p><p class="vi">→ ${q.b1Vi}</p>`;
                html += `<p><span class="b2">[B2]</span> ${q.b2}</p><p class="vi">→ ${q.b2Vi}</p>`;
            });
        }
    });
    html += `</body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${state.testId}_Speaking_Sample_Answers_B1_B2.doc`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showToast("Đã tải file Word bài mẫu Speaking (.doc)!", "success");
};

function renderResultDetails(skill, shouldScroll = true) {
    // Stop any running TTS when switching result panels
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    DOM.resultDetailsPanel.style.display = "block";
    
    const panelTitle = DOM.detailsPanelTitle;
    const body = DOM.detailsPanelBody;
    
    body.innerHTML = "";
    
    if (skill === "listening") {
        panelTitle.innerHTML = `<i class="fa-solid fa-headphones text-violet"></i> KẾT QUẢ &amp; GIẢI THÍCH CHI TIẾT — NGHE (LISTENING)`;
        renderListeningResultView(body);
    } else if (skill === "reading") {
        panelTitle.innerHTML = `<i class="fa-solid fa-book-open text-emerald"></i> KẾT QUẢ &amp; ĐỐI CHIẾU BÀI ĐỌC — ĐỌC (READING)`;
        renderReadingResultView(body);
    } else if (skill === "writing") {
        panelTitle.innerHTML = `<i class="fa-solid fa-pen-nib text-amber"></i> ĐÁNH GIÁ &amp; SO SÁNH BÀI MẪU — VIẾT (WRITING)`;
        renderWritingResultView(body);
    } else if (skill === "speaking") {
        panelTitle.innerHTML = `<i class="fa-solid fa-microphone-lines text-pink"></i> NGHE LẠI BÀI NÓI &amp; BÀI GIẢI CHI TIẾT — NÓI (SPEAKING)`;
        renderSpeakingResultView(body);
    }
    
    if (shouldScroll) {
        DOM.resultDetailsPanel.scrollIntoView({ behavior: "smooth" });
    }
}

// Global script helpers
window.toggleResultTranscript = function(qid, btnEl) {
    const box = document.getElementById(`transcript-box-${qid}`);
    if (box) {
        const isHidden = box.style.display === "none";
        box.style.display = isHidden ? "block" : "none";
        if (btnEl) {
            const span = btnEl.querySelector("span");
            const chev = btnEl.querySelector(".lr-chev");
            if (span) span.textContent = isHidden
                ? `Ẩn Transcript & Dẫn chứng (Câu ${qid})`
                : `Xem Transcript & Dẫn chứng từ audio (Câu ${qid})`;
            if (chev) chev.className = isHidden ? "fa-solid fa-chevron-up lr-chev" : "fa-solid fa-chevron-down lr-chev";
        }
    }
};

window.toggleSpkTranslation = function(btnEl) {
    const body = btnEl.nextElementSibling;
    const icon = btnEl.querySelector(".spk-chevron");
    if (!body) return;
    const isHidden = body.style.display === "none";
    body.style.display = isHidden ? "block" : "none";
    if (icon) {
        icon.className = isHidden ? "fa-solid fa-chevron-up spk-chevron" : "fa-solid fa-chevron-down spk-chevron";
    }
};

window.filterSpeakingLevel = function(btnEl, filter) {
    const wrapper = btnEl.closest(".spk-solution-wrapper");
    if (!wrapper) return;
    wrapper.querySelectorAll(".spk-filter-btn").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
    wrapper.querySelectorAll(".spk-level-box").forEach(box => {
        const lvl = box.getAttribute("data-level");
        box.style.display = (filter === "all" || filter === lvl) ? "" : "none";
    });
};

let currentSpeakingTTSBtn = null;
window.playMockTestTTS = function(btnEl) {
    if (!("speechSynthesis" in window)) {
        showToast("Trình duyệt của bạn không hỗ trợ đọc mẫu (Text-to-Speech).", "error");
        return;
    }

    const resetBtn = (b) => {
        if (!b) return;
        b.classList.remove("playing");
        b.innerHTML = `<i class="fa-solid fa-volume-high"></i> <span>Nghe đọc mẫu</span>`;
    };

    // If clicking the currently playing button, stop it
    if (currentSpeakingTTSBtn === btnEl && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        resetBtn(btnEl);
        currentSpeakingTTSBtn = null;
        return;
    }

    window.speechSynthesis.cancel();
    resetBtn(currentSpeakingTTSBtn);

    const levelBox = btnEl.closest(".spk-level-box");
    const textEl = levelBox ? levelBox.querySelector(".spk-level-text") : null;
    if (!textEl) return;

    const cleanText = textEl.innerText.replace(/\s+/g, " ").trim();
    if (!cleanText) return;

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "en-US";
    utter.rate = 0.94;
    utter.pitch = 1.0;

    // Pick a natural English voice if available
    const voices = window.speechSynthesis.getVoices();
    const preferred =
        voices.find(v => /en[-_](US|GB)/i.test(v.lang) && /Samantha|Google US English|Google UK English|Daniel|Karen/i.test(v.name)) ||
        voices.find(v => /^en/i.test(v.lang));
    if (preferred) utter.voice = preferred;

    currentSpeakingTTSBtn = btnEl;
    btnEl.classList.add("playing");
    btnEl.innerHTML = `<i class="fa-solid fa-stop"></i> <span>Đang đọc...</span>`;

    utter.onend = () => {
        resetBtn(btnEl);
        if (currentSpeakingTTSBtn === btnEl) currentSpeakingTTSBtn = null;
    };
    utter.onerror = () => {
        resetBtn(btnEl);
        if (currentSpeakingTTSBtn === btnEl) currentSpeakingTTSBtn = null;
    };

    window.speechSynthesis.speak(utter);
};

// ==========================================================================
// 13. Common Utilities & Helper Functions
// ==========================================================================

// Display a simple modern toast message
function showToast(msg, type = "info") {
    // check if toast exists
    let toast = document.getElementById("toast-container");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-container";
        toast.className = "toast-msg";
        document.body.appendChild(toast);
    }
    
    // Set icon based on type
    let iconClass = "fa-circle-info";
    if (type === "success") iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-xmark";
    
    toast.className = `toast-msg show toast-${type}`;
    toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${msg}</span>`;
    
    // hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Convert seconds to mm:ss format
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
}

// Character ordering index: ord('A') is 0, ord('B') is 1, etc.
function ord(char) {
    return char.charCodeAt(0) - 65;
}

// Fast DOM label formatter
function fLabel(val) {
    return val.replace(/\s+/g, '-').toLowerCase();
}

// ==========================================================================
// 14. Password Verification & Exam Lock screen logic
// ==========================================================================
function attachLockGateListeners() {
    // Show/Hide password toggle
    DOM.btnToggleLockPwd.addEventListener("click", () => {
        const input = DOM.lockPassword;
        const icon = DOM.btnToggleLockPwd.querySelector("i");
        if (input.type === "password") {
            input.type = "text";
            icon.className = "fa-solid fa-eye-slash";
        } else {
            input.type = "password";
            icon.className = "fa-solid fa-eye";
        }
    });

    // Send Login Record to Google Form
    function sendLoginToGoogleForm(name, className, testCode) {
        try {
            const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc7PpUuIwfXofYNKtZ2L_YqhJTlh-Xc7SoBqAgjXxtUla6XZw/formResponse";
            const ENTRY_ID = "entry.1205151935";
            const entryText = `${name} - ${className} - ${testCode}`;

            const formData = new FormData();
            formData.append(ENTRY_ID, entryText);

            fetch(FORM_URL, {
                method: "POST",
                mode: "no-cors",
                body: formData
            }).catch(e => console.log("Google Form background sync:", e));

            // Hidden iframe fallback
            const iframe = document.createElement("iframe");
            iframe.name = "vstep_hidden_form_iframe";
            iframe.style.display = "none";
            document.body.appendChild(iframe);

            const form = document.createElement("form");
            form.action = FORM_URL;
            form.method = "POST";
            form.target = "vstep_hidden_form_iframe";
            form.style.display = "none";

            const input = document.createElement("input");
            input.type = "hidden";
            input.name = ENTRY_ID;
            input.value = entryText;
            form.appendChild(input);

            document.body.appendChild(form);
            form.submit();

            setTimeout(() => {
                try {
                    form.remove();
                    iframe.remove();
                } catch(e) {}
            }, 3000);
        } catch (err) {
            console.error("Form submit helper error:", err);
        }
    }

    function shakeLockCard() {
        const card = DOM.lockScreen.querySelector(".lock-card");
        if (card) {
            card.classList.remove("shake");
            void card.offsetWidth;
            card.classList.add("shake");
            setTimeout(() => card.classList.remove("shake"), 400);
        }
    }

    // Handle unlocking action
    async function handleUnlock() {
        const studentName = DOM.lockStudentName.value.trim();
        const studentClass = DOM.lockStudentClass.value.trim();
        const accountId = DOM.lockTestId.value; // e.g. "VSTEP01"
        const password = DOM.lockPassword.value.trim();
        
        DOM.lockErrorMsg.style.display = "none";

        if (!studentName) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = "Vui lòng nhập đầy đủ Họ và tên của bạn!";
            shakeLockCard();
            DOM.lockStudentName.focus();
            return;
        }

        if (!studentClass) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = "Vui lòng nhập Lớp học của bạn!";
            shakeLockCard();
            DOM.lockStudentClass.focus();
            return;
        }

        let cleanClass = studentClass.replace(/^(LỚP|LOP|CLASS)\s*/i, "").replace(/\s+/g, "").toUpperCase();
        const normNoTone = studentName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d");
        const normClassNoTone = studentClass.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
        if (normNoTone.includes("gia tue") || normNoTone.replace(/\s+/g, "").includes("giatue") || normClassNoTone.trim() === "b2" || cleanClass === "B2") {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = 'Tài khoản học viên "Gia Tuệ" hiện đã bị KHÓA! Vui lòng liên hệ Giáo viên (Cô Nguyệt).';
            shakeLockCard();
            DOM.lockStudentName.focus();
            return;
        }
        
        const isTeacher = isTeacherAccount(studentName, cleanClass) || isTeacherAccount(studentName, studentClass);
        const ALLOWED_CLASSES = ['CB210', 'CB211', 'CB213', 'ONB103', 'B212', 'GV'];
        const bannedClasses = ['CB196', 'CB201', 'CB202', 'CB206', 'CB219', 'CB220', 'B209'];
        
        if (!isTeacher && bannedClasses.includes(cleanClass)) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = `Lớp ${studentClass} đã kết thúc khóa học và không được phép đăng nhập!`;
            shakeLockCard();
            DOM.lockStudentClass.focus();
            return;
        }

        if (!isTeacher && !ALLOWED_CLASSES.includes(cleanClass)) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = `Lớp "${studentClass}" không hợp lệ hoặc đã kết thúc! Hệ thống hiện chỉ cấp quyền cho các lớp: CB210, CB211, CB213, ONB103!`;
            shakeLockCard();
            DOM.lockStudentClass.focus();
            return;
        }

        if (cleanClass === "GV" && !isTeacher) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = "Mã lớp GV chỉ dành riêng cho tài khoản Giáo viên (PTMN)!";
            shakeLockCard();
            DOM.lockStudentClass.focus();
            return;
        }

        let finalStudentName = studentName;
        let finalStudentClass = isTeacher ? (cleanClass === "GV" ? "GV" : cleanClass) : cleanClass;

        if (!isTeacher) {
            const roster = VALID_STUDENTS[cleanClass] || [];
            if (roster.length === 0) {
                DOM.lockErrorMsg.style.display = "flex";
                DOM.lockErrorText.textContent = `Lớp "${studentClass}" không hợp lệ. Vui lòng kiểm tra lại mã lớp!`;
                shakeLockCard();
                DOM.lockStudentClass.focus();
                return;
            }
            const normInp = normalizeVietnameseName(studentName);
            const matchedStudent = roster.find(st => normalizeVietnameseName(st) === normInp);
            if (!matchedStudent) {
                DOM.lockErrorMsg.style.display = "flex";
                DOM.lockErrorText.textContent = `Họ và tên "${studentName}" không có trong danh sách lớp ${cleanClass}! Vui lòng kiểm tra lại họ và tên có dấu.`;
                shakeLockCard();
                DOM.lockStudentName.focus();
                return;
            }
            finalStudentName = matchedStudent;
        }

        if (!isTeacher && !password) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = "Vui lòng nhập mật khẩu truy cập đề thi!";
            shakeLockCard();
            DOM.lockPassword.focus();
            return;
        }

        const isCorrectPassword = (
            isTeacher ||
            (TEST_PASSWORDS[accountId] && TEST_PASSWORDS[accountId].toLowerCase() === password.toLowerCase()) ||
            ['STUDYHARD', 'VSTEPSEPTEMBER', 'PTMN2896', 'PTMN2412', 'PTMN2805'].includes(password.toUpperCase()) ||
            password.toUpperCase() === cleanClass
        );

        if (isCorrectPassword) {
            // Correct password
            const testId = accountId.replace("VSTEP", "VSTEPTEST"); // e.g. "VSTEP01" -> "VSTEPTEST01"
            
            sessionStorage.setItem("unlocked_test_" + testId, "true");
            sessionStorage.setItem("unlocked_active_test", testId);
            sessionStorage.setItem("unlocked_student_name", finalStudentName);
            sessionStorage.setItem("unlocked_student_class", finalStudentClass);
            sessionStorage.setItem("unlocked_candidate_account", accountId);
            localStorage.setItem("vstep_student_name", finalStudentName);
            localStorage.setItem("vstep_student_class", finalStudentClass);
            
            state.testId = testId;
            state.candidateCode = testId;
            state.candidateName = finalStudentName;
            state.candidateClass = finalStudentClass;
            state.candidateAccount = accountId;
            state.isTeacher = isTeacher;
            
            // Send login record to Google Form (skip for Teacher accounts to keep student sheet clean)
            if (!isTeacher) {
                sendLoginToGoogleForm(finalStudentName, finalStudentClass, accountId);
            }
            
            // Clear password field
            DOM.lockPassword.value = "";
            
            // Hide lock screen overlay, show prep screen
            DOM.lockScreen.classList.remove("active");
            DOM.prepScreen.classList.add("active");
            
            // Load and init data
            await initUnlockedExam();
            if (speakingBellController) {
                speakingBellController.updateVisibility();
                speakingBellController.refresh();
            }
            
            showToast("Mở khóa đề thi thành công!", "success");
        } else {
            // Incorrect password
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = "Mật khẩu mở khóa không chính xác!";
            shakeLockCard();
            DOM.lockPassword.select();
            DOM.lockPassword.focus();
        }
    }
    
    
    DOM.btnUnlockExam.addEventListener("click", handleUnlock);
    
    // Press Enter to submit
    DOM.lockPassword.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            handleUnlock();
        }
    });
}


// Added to fix missing function error
function stopListeningAudio() {
    if (state.listeningAudioElement) {
        state.listeningAudioElement.pause();
        state.listeningAudioElement = null;
    }
    if (state.activeListeningAudios) {
        for (let audioId in state.activeListeningAudios) {
            if (state.activeListeningAudios[audioId]) {
                state.activeListeningAudios[audioId].pause();
            }
        }
        state.activeListeningAudios = {};
    }
}

// Added Listening Single Play Listener & Helpers
if (DOM.btnListeningPlay) {
    DOM.btnListeningPlay.addEventListener("click", () => {
        const partData = state.testData.listening.find(p => p.partId === state.activePart);
        if (!partData || !partData.audioUrl) return;
        const freeAudio = state.isTeacher || state.isReviewMode;
        
        if (!freeAudio && state.listeningAudioPlayed[state.activePart]) {
            showToast("Bạn đã nghe bài này rồi. Thí sinh chỉ được nghe 1 lần.", "warning");
            return;
        }

        // Teacher Freedom Mode or Review Mode: toggle pause/play
        if (freeAudio && state.listeningAudioElement && !state.listeningAudioElement.paused) {
            state.listeningAudioElement.pause();
            DOM.btnListeningPlay.innerHTML = "<i class='fa-solid fa-play'></i>";
            return;
        }
        
        if (!state.listeningAudioElement) {
            const safeUrl = encodeURI(partData.audioUrl);
            state.listeningAudioElement = new Audio(safeUrl);
            state.listeningAudioElement.addEventListener("timeupdate", () => {
                if (state.listeningAudioElement && state.listeningAudioElement.duration) {
                    const pct = (state.listeningAudioElement.currentTime / state.listeningAudioElement.duration) * 100;
                    DOM.listeningProgressBar.style.width = `${pct}%`;
                    DOM.listeningPlayerTime.textContent = formatAudioTime(state.listeningAudioElement.currentTime) + " / " + formatAudioTime(state.listeningAudioElement.duration);
                }
            });
            state.listeningAudioElement.addEventListener("ended", () => {
                if (state.isTeacher || state.isReviewMode) {
                    DOM.btnListeningPlay.innerHTML = "<i class='fa-solid fa-rotate-right'></i>";
                    showToast("Đã phát hết băng Audio (có thể bấm nghe lại bất cứ lúc nào).", "info");
                } else {
                    state.listeningAudioPlayed[state.activePart] = true;
                    DOM.btnListeningPlay.disabled = true;
                    DOM.btnListeningPlay.innerHTML = "<i class='fa-solid fa-lock'></i>";
                    showToast("Đã nghe xong băng Audio.", "info");
                }
            });
            state.listeningAudioElement.addEventListener("error", (e) => {
                showToast("Lỗi tải file âm thanh. Vui lòng kiểm tra lại file âm thanh.", "error");
            });
        }
        
        state.listeningAudioElement.play().then(() => {
            DOM.btnListeningPlay.innerHTML = (state.isTeacher || state.isReviewMode) ? "<i class='fa-solid fa-pause'></i>" : "<i class='fa-solid fa-volume-high'></i>";
            if (!state.isTeacher && !state.isReviewMode) showToast("Bắt đầu phát Audio bài nghe...", "info");
        }).catch(err => {
            console.error("Audio play error:", err);
            showToast("Không thể phát audio: " + err.message, "error");
        });
    });

    // Teacher & Review Mode seekable timeline click for single player (Part 1)
    const topSingleTimeline = document.querySelector("#listening-single-player .listening-player-timeline");
    if (topSingleTimeline) {
        topSingleTimeline.addEventListener("click", (e) => {
            if (!state.isTeacher && !state.isReviewMode) return;
            if (state.listeningAudioElement && state.listeningAudioElement.duration) {
                const rect = topSingleTimeline.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                state.listeningAudioElement.currentTime = ratio * state.listeningAudioElement.duration;
            } else {
                showToast("Hãy bấm Play trước rồi bấm lên thanh tiến trình để tua.", "info");
            }
        });
    }
}

function formatAudioTime(secs) {
    if (isNaN(secs)) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
}

// ==========================================================================
// TRỢ LÝ MISS NGUYỆT — SPEAKING AI GRADER BRIDGE (HẸN TRẢ SAU 4 TIẾNG)
// ==========================================================================
let speakingBellController = null;

function getNumericSpeakingMockTestId(testCode) {
    const m = String(testCode || state.testId || "VSTEPTEST01").match(/(\d+)/);
    const num = m ? parseInt(m[1], 10) : 1;
    // Mã 101, 102, 103... tách biệt hoàn toàn với Speaking Mock Tests 01..99
    return 100 + Math.max(1, num);
}

function htmlToCleanPromptText(html) {
    if (!html) return "";
    const div = document.createElement("div");
    div.innerHTML = String(html)
        .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, "\n")
        .replace(/<br\s*\/?>/gi, "\n");
    return (div.textContent || div.innerText || "")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function extractSpeakingPromptsForGrader(testData) {
    const parts = (testData && testData.speaking && Array.isArray(testData.speaking.parts))
        ? testData.speaking.parts
        : [];
    const byId = (pid) => {
        const found = parts.find(p => Number(p.partId) === pid);
        return found ? htmlToCleanPromptText(found.prompt) : "";
    };
    return {
        part1: byId(1),
        part2: byId(2),
        part3: byId(3)
    };
}

function mountSpeakingAiGraderPanel(parentEl) {
    if (!parentEl || typeof window.VstepSpeakingGrader === "undefined" || typeof window.VstepSpeakingGrader.mountCustomTestPanel !== "function") {
        return;
    }
    const host = document.createElement("div");
    host.className = "spk-ai-grader-host";
    host.style.margin = "16px 0 8px";
    parentEl.appendChild(host);

    const numericId = getNumericSpeakingMockTestId(state.testId);
    const shortNum = String(Math.max(1, numericId - 100)).padStart(2, "0");
    const testTitle = `Full Mock Test ${shortNum} · Speaking`;

    window.VstepSpeakingGrader.mountCustomTestPanel(host, {
        testId: numericId,
        testTitle,
        releaseDelayHours: 4,
        getStudentIdentity: () => ({
            name: state.candidateName || localStorage.getItem("vstep_student_name") || "",
            classCode: state.candidateClass || localStorage.getItem("vstep_student_class") || ""
        }),
        getRecordings: async () => {
            await finalizeSpeakingRecording();
            const [b1, b2, b3] = await Promise.all([
                getSavedSpeakingBlob(state.testId, 1),
                getSavedSpeakingBlob(state.testId, 2),
                getSavedSpeakingBlob(state.testId, 3)
            ]);
            return { 1: b1 || null, 2: b2 || null, 3: b3 || null };
        },
        getPrompts: () => extractSpeakingPromptsForGrader(state.testData),
        onSubmitted: () => {
            if (speakingBellController && typeof speakingBellController.refresh === "function") {
                speakingBellController.refresh();
            }
        }
    });
}

function initSpeakingAiBell() {
    if (typeof window.VstepSpeakingGrader === "undefined" || typeof window.VstepSpeakingGrader.mountFloatingBell !== "function") {
        return;
    }
    speakingBellController = window.VstepSpeakingGrader.mountFloatingBell({
        releaseDelayHours: 4,
        getStudentIdentity: () => ({
            name: state.candidateName || localStorage.getItem("vstep_student_name") || "",
            classCode: state.candidateClass || localStorage.getItem("vstep_student_class") || ""
        }),
        isTeacher: () => Boolean(state.isTeacher),
        shouldShow: () => {
            const lockEl = document.getElementById("lock-screen");
            if (lockEl && lockEl.classList.contains("active")) return false;
            const examEl = document.getElementById("exam-screen");
            // Ẩn chuông trong lúc học viên đang làm bài thi bấm giờ để không gây xao nhãng
            if (examEl && examEl.classList.contains("active") && !state.isReviewMode && !state.isTeacher) {
                return false;
            }
            return true;
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSpeakingAiBell);
} else {
    initSpeakingAiBell();
}
