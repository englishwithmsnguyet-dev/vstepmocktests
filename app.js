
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
    timerPaused: false
};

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
    const examTools = document.getElementById("teacher-exam-tools");
    const resultTools = document.getElementById("teacher-result-tools");
    const examSwitcher = document.getElementById("teacher-test-switcher");
    const resultSwitcher = document.getElementById("teacher-result-test-switcher");

    if (quickSolBtn) quickSolBtn.style.display = isT ? "inline-flex" : "none";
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

    if (stayOnResultScreen) {
        await submitExam(true);
        const currentOpen = document.querySelector(".score-card.active-skill-card .btn-view-skill-results");
        if (currentOpen) {
            renderResultDetails(currentOpen.dataset.target);
        }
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
    
    // Startup webcam
    initWebcam();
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
        
        const mediaRecorder = new MediaRecorder(stream);
        state.deviceCheckRecorder = mediaRecorder;
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                state.deviceCheckChunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = () => {
            state.deviceCheckBlob = new Blob(state.deviceCheckChunks, { type: "audio/ogg; codecs=opus" });
            DOM.btnPlayTest.disabled = false;
            DOM.recordingStatusText.textContent = "Kiểm tra hoàn thành";
            DOM.waveformContainer.classList.remove("active");
            
            // Stop mic track
            stream.getTracks().forEach(track => track.stop());
            stopDeviceVisualizer();
        };
        
        mediaRecorder.start();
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

// Click NHẬN ĐỀ
DOM.btnStartExam.addEventListener("click", () => {
    if (!state.isTeacher && typeof VstepExamRoom !== 'undefined' && !VstepExamRoom.canStudentStartExam('vstep')) {
        alert("⛔ PHÒNG THI VSTEP TỔNG HỢP HIỆN ĐANG ĐÓNG!\n\nVui lòng chờ Giáo viên (Cô Nguyệt) mở phòng để vào làm bài.");
        return;
    }
    // 1. Release prep devices
    stopWebcam();
    stopDeviceVisualizer();
    DOM.sampleAudio.pause();
    
    // 2. Set default candidate avatar in Exam Header
    if (!state.candidatePhoto) {
        DOM.examAvatar.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%237c3aed'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
        DOM.resultAvatar.src = DOM.examAvatar.src;
    }
    
    // 3. Screen transition
    DOM.prepScreen.classList.remove("active");
    DOM.examScreen.classList.add("active");
    
    // 4. Initialize exam timers
    initExamTimers();
    
    // 5. Render first skill/part
    loadSkillPart(state.activeSkill, state.activePart);
    
    showToast(state.isTeacher ? "👑 Chế độ Giáo viên: Đã mở khóa toàn bộ quyền tự do!" : "Bài thi bắt đầu! Chúc bạn thi tốt.", "info");
});

function initExamTimers() {
    if (state.globalInterval) {
        clearInterval(state.globalInterval);
        state.globalInterval = null;
    }
    // Set timing durations from state
    for (let skill in state.skillTimers) {
        state.skillTimeRemaining[skill] = state.skillTimers[skill];
    }
    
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
    // 1. Reset active visual indicators on skill areas
    document.querySelectorAll(".skill-area").forEach(area => area.classList.remove("active"));
    
    state.activeSkill = skill;
    state.activePart = part;
    
    // Stop any listening audio playing
    stopListeningAudio();
    
    // Stop speaking timer if switching away
    stopSpeakingSubTimer();
    
    // Toggle body scroll locking for split layout screens (reading, writing)
    if (skill === "reading" || skill === "writing") {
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
            VstepDB.getAudioRecording(state.testId, 1),
            VstepDB.getAudioRecording(state.testId, 2),
            VstepDB.getAudioRecording(state.testId, 3)
        ]).then(blobs => {
            blobs.forEach(b => { if (b) countSpeak++; });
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
            const isPlayed = !state.isTeacher && state.listeningAudioPlayed[audioId];
            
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
                        <div class="listening-player-timeline ${state.isTeacher ? "teacher-seekable-timeline" : ""}" data-audio-id="${audioId}" title="${state.isTeacher ? "Bấm để tua nhanh đến vị trí bất kỳ" : ""}">
                            <div class="listening-multi-progress-bar" data-audio-id="${audioId}" style="width: ${isPlayed ? "100%" : "0%"}"></div>
                        </div>
                    </div>
                    <span class="listening-player-time listening-multi-player-time" data-audio-id="${audioId}">${isPlayed ? "Đã khóa" : "0:00"}</span>
                </div>
                <div class="listening-compliance-warning ${state.isTeacher ? "teacher-audio-notice" : ""}" style="margin-top: 10px; width: 100%;">
                    <i class="fa-solid ${state.isTeacher ? "fa-crown" : "fa-triangle-exclamation"}"></i>
                    <span>${state.isTeacher ? "Chế độ Giáo viên: Tự do Phát/Tạm dừng, bấm lên thanh thời gian để tua nhanh và nghe lại không giới hạn." : "* Nhấn Play để bắt đầu bài nghe. Thí sinh chỉ được nghe một lần."}</span>
                </div>
            `;
            groupCard.appendChild(inlinePlayer);
            
            groupQuestions.forEach(q => {
                const qBox = createQuestionDOM(q);
                groupCard.appendChild(qBox);
            });
            
            DOM.listeningQuestions.appendChild(groupCard);
        });
        
        document.querySelectorAll(".btn-listening-play-multi").forEach(btn => {
            btn.addEventListener("click", () => {
                const audioId = btn.dataset.audioId;
                const url = btn.dataset.url;
                if (!state.isTeacher && state.listeningAudioPlayed[audioId]) {
                    showToast("Bạn đã nghe bài này rồi. Thí sinh chỉ được nghe 1 lần.", "warning");
                    return;
                }

                // Teacher toggle pause/play on the active audio
                if (state.isTeacher && state.activeListeningAudios[audioId] && !state.activeListeningAudios[audioId].paused) {
                    state.activeListeningAudios[audioId].pause();
                    btn.innerHTML = "<i class='fa-solid fa-play'></i>";
                    return;
                }
                
                for (let k in state.activeListeningAudios) {
                    if (k !== audioId && state.activeListeningAudios[k]) {
                        state.activeListeningAudios[k].pause();
                        const otherBtn = document.querySelector(`.btn-listening-play-multi[data-audio-id="${k}"]`);
                        if (otherBtn && state.isTeacher) otherBtn.innerHTML = "<i class='fa-solid fa-play'></i>";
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
                        if (state.isTeacher) {
                            btn.innerHTML = "<i class='fa-solid fa-rotate-right'></i>";
                            showToast("Đã phát hết đoạn audio (GV có thể bấm nghe lại bất cứ lúc nào).", "info");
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
                    btn.innerHTML = state.isTeacher ? "<i class='fa-solid fa-pause'></i>" : "<i class='fa-solid fa-volume-high'></i>";
                    if (!state.isTeacher) showToast("Bắt đầu phát Audio...", "info");
                }).catch(err => {
                    showToast("Không thể phát audio: " + err.message, "error");
                });
            });
        });

        // Teacher seekable timeline click for multi-player
        if (state.isTeacher) {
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
            topTimeline.classList.toggle("teacher-seekable-timeline", state.isTeacher);
            topTimeline.title = state.isTeacher ? "Bấm để tua nhanh đến vị trí bất kỳ" : "";
        }
        if (topWarn) {
            topWarn.classList.toggle("teacher-audio-notice", state.isTeacher);
            topWarn.innerHTML = state.isTeacher
                ? `<i class="fa-solid fa-crown"></i><span>Chế độ Giáo viên: Tự do Phát/Tạm dừng, bấm lên thanh thời gian để tua nhanh và nghe lại không giới hạn.</span>`
                : `<i class="fa-solid fa-triangle-exclamation"></i><span>* Nhấn Play để bắt đầu bài nghe. Khi đã bắt đầu, không thể tạm dừng. Thí sinh chỉ được nghe một lần.</span>`;
        }
        
        if (!state.isTeacher && state.listeningAudioPlayed[partId]) {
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

function createQuestionDOM(q) {
    const qBox = document.createElement("div");
    qBox.className = "question-item-box";
    qBox.id = fLabel(`listening_q_${q.id}`);
    
    const qHeader = document.createElement("div");
    qHeader.className = "question-header-row";
    qHeader.innerHTML = `<strong>Question ${q.id}:</strong> ${q.question}`;
    qBox.appendChild(qHeader);
    
    const optionsList = document.createElement("div");
    optionsList.className = "question-options-list";
    
    q.options.forEach((optText, index) => {
        const letter = String.fromCharCode(65 + index);
        const optionItem = document.createElement("div");
        optionItem.className = "option-choice-item";
        
        const savedAns = state.answers.listening[q.id];
        if (savedAns === letter) {
            optionItem.classList.add("selected");
        }
        
        optionItem.innerHTML = `
            <input type="radio" name="listening_opt_${q.id}" class="option-radio" value="${letter}" ${savedAns === letter ? "checked" : ""}>
            <span><strong>${letter}.</strong> ${optText}</span>
        `;
        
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
        
        optionsList.appendChild(optionItem);
    });
    
    qBox.appendChild(optionsList);
    return qBox;
}

// 8. Reading Skill Controller
// ==========================================================================
function renderReadingPart(partId) {
    const partData = state.testData.reading.parts.find(p => p.partId === partId);
    if (!partData) return;
    
    // Render passage
    DOM.readingPassageContent.innerHTML = partData.passage;
    
    // Render questions
    DOM.readingQuestions.innerHTML = "";
    partData.questions.forEach(q => {
        const qBox = document.createElement("div");
        qBox.className = "question-item-box";
        qBox.id = fLabel(`reading_q_${q.id}`);
        
        // Question title
        const qHeader = document.createElement("div");
        qHeader.className = "question-header-row";
        qHeader.innerHTML = `<strong>Question ${q.id}:</strong> ${q.question}`;
        qBox.appendChild(qHeader);
        
        // Options container
        const optionsList = document.createElement("div");
        optionsList.className = "question-options-list";
        
        q.options.forEach((optText, index) => {
            const letter = String.fromCharCode(65 + index); // A, B, C, D
            const optionItem = document.createElement("div");
            optionItem.className = "option-choice-item";
            
            const savedAns = state.answers.reading[q.id];
            if (savedAns === letter) {
                optionItem.classList.add("selected");
            }
            
            optionItem.innerHTML = `
                <input type="radio" name="reading_opt_${q.id}" class="option-radio" value="${letter}" ${savedAns === letter ? "checked" : ""}>
                <span><strong>${letter}.</strong> ${optText}</span>
            `;
            
            optionItem.addEventListener("click", () => {
                optionItem.querySelector("input").checked = true;
                optionItem.parentNode.querySelectorAll(".option-choice-item").forEach(item => item.classList.remove("selected"));
                optionItem.classList.add("selected");
                
                // save answer
                state.answers.reading[q.id] = letter;
                updateBottomNavPills();
                updateProgressRatioLabel();
            });
            
            optionsList.appendChild(optionItem);
        });
        
        qBox.appendChild(optionsList);
        DOM.readingQuestions.appendChild(qBox);
    });
}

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
    
    // Word counter update
    updateWordCount(savedAns);
}

DOM.writingTextarea.addEventListener("input", (e) => {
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
    
    DOM.speakingPromptContent.innerHTML = partData.prompt;
    
    // Completely hide the manual Next Part button to enforce automated transitions
    // DOM.btnNextPart.style.display = "none";
    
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
    
    DOM.speakingStageLabel.textContent = "CHUẨN BỊ";
    DOM.speakingStageLabel.style.color = "var(--color-amber)";
    DOM.btnSpeakingSkipPrep.style.display = state.isTeacher ? "inline-flex" : "none";
    DOM.speakingRecordIndicator.style.display = "none";
    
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

async function startSpeakingRecord(speakTime) {
    state.speakingStage = "speak";
    state.speakingTimeRemaining = speakTime;
    
    DOM.speakingStageLabel.textContent = "ĐANG THU ÂM";
    DOM.speakingStageLabel.style.color = "var(--color-red)";
    DOM.btnSpeakingSkipPrep.style.display = "none";
    DOM.speakingRecordIndicator.style.display = "block";
    DOM.speakingTimerRingProgress.style.stroke = "var(--color-red)";
    
    // Double synthesized beep to start speaking
    playSynthesizedTone(880, 0.15);
    setTimeout(() => playSynthesizedTone(880, 0.15), 200);
    
    // Initialize recording
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.speakingStream = stream;
        state.speakingAudioChunks = [];
        
        // Start visuals visualizer
        setupSpeakingVisualizer(stream);
        
        const mediaRecorder = new MediaRecorder(stream);
        state.speakingMediaRecorder = mediaRecorder;
        
        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                state.speakingAudioChunks.push(e.data);
            }
        };
        
        mediaRecorder.onstop = async () => {
            const audioBlob = new Blob(state.speakingAudioChunks, { type: "audio/ogg; codecs=opus" });
            
            // Save inside IndexedDB
            await VstepDB.saveAudioRecording(state.testId, state.activePart, audioBlob);
            
            // Stop tracks
            stream.getTracks().forEach(track => track.stop());
            stopSpeakingVisualizer();
            
            showToast(`Đã lưu bài thu âm Speaking Part ${state.activePart} thành công.`, "success");
            updateBottomNavPills();
            updateProgressRatioLabel();
        };
        
        mediaRecorder.start();
        DOM.speakingStatusText.textContent = "GHI ÂM ĐANG BẬT";
        
    } catch (e) {
        console.error("Speaking mic initialization failed:", e);
        showToast("Không tìm thấy Microphone hoặc lỗi quyền thu âm.", "error");
        DOM.speakingStatusText.textContent = "Lỗi thiết bị!";
    }
    
    // Start countdown timer
    runSpeakingSubTimer(speakTime, () => {
        // Callback when speaking finishes
        stopSpeakingRecording();
    });
}

function stopSpeakingRecording() {
    if (state.speakingMediaRecorder && state.speakingMediaRecorder.state === "recording") {
        state.speakingMediaRecorder.stop();
        state.speakingMediaRecorder = null;
    }
    
    // Double beep at completion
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
        if (state.activePart < 3) {
            loadSkillPart("speaking", state.activePart + 1);
        } else {
            showToast("Đã hoàn thành phần thi Nói. Đang tự động nộp bài...", "success");
            setTimeout(() => {
                submitExam();
            }, 1000);
        }
    }, 1500);
}

function runSpeakingSubTimer(totalSecs, callback) {
    stopSpeakingSubTimer();
    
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
    if (state.speakingTimerInterval) {
        clearInterval(state.speakingTimerInterval);
        state.speakingTimerInterval = null;
    }
    // Stop mic recording if active
    if (state.speakingMediaRecorder && state.speakingMediaRecorder.state === "recording") {
        state.speakingMediaRecorder.stop();
        state.speakingMediaRecorder = null;
    }
}

function setTimerRingProgress(percent) {
    const circle = DOM.speakingTimerRingProgress;
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius; // ~534
    const offset = circumference - (percent / 100) * circumference;
    circle.style.strokeDashoffset = offset;
}

function setupSpeakingVisualizer(stream) {
    state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = state.audioContext.createMediaStreamSource(stream);
    state.analyser = state.audioContext.createAnalyser();
    state.analyser.fftSize = 256;
    source.connect(state.analyser);
    
    const canvas = DOM.speakingWaveformCanvas;
    const ctx = canvas.getContext("2d");
    const bufferLength = state.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    function draw() {
        if (!state.analyser) return;
        requestAnimationFrame(draw);
        
        state.analyser.getByteFrequencyData(dataArray);
        
        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let barHeight;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            barHeight = dataArray[i] / 2.2;
            
            // HSL red/pink gradient for record visualization
            ctx.fillStyle = `hsl(${340 + (i * 2)}, 90%, 55%)`;
            ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            
            x += barWidth + 1;
        }
    }
    
    draw();
}

function stopSpeakingVisualizer() {
    state.analyser = null;
    if (state.audioContext) {
        state.audioContext.close();
        state.audioContext = null;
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
            
            // Limit navigation to the active skill only (Teachers have unrestricted navigation!)
            if (!state.isTeacher && skill !== state.activeSkill) {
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
            } else {
                showToast("Bạn đang ở phần cuối cùng của bài thi. Hãy nhấn 'Nộp bài' để hoàn tất.", "info");
            }
        }
    });
    
    // Save button
    DOM.btnSaveProgress.addEventListener("click", async () => {
        await VstepDB.saveAnswers(state.testId, state.answers);
        showToast("Đã lưu bài làm vào bộ nhớ cục bộ thành công!", "success");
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
    DOM.btnRestartExam.addEventListener("click", async () => {
        const doubleCheck = confirm("Bạn muốn xóa kết quả và thực hiện lại bài thi từ đầu?");
        if (doubleCheck) {
            await VstepDB.clearAll(state.testId);
            
            // Reset state answers
            state.answers = {
                listening: {},
                reading: {},
                writing: {}
            };
            state.activeSkill = "listening";
            state.activePart = 1;
            state.listeningAudioPlayed = {};
            
            // Reload page or transition to prep
            DOM.resultScreen.classList.remove("active");
            DOM.prepScreen.classList.add("active");
            initWebcam();
        }
    });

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
        
        // Lock pills of other skills (Teachers have full freedom across all skills & parts!)
        if (!state.isTeacher && skill !== state.activeSkill) {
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
            // Speaks are async indexedDB checks
            VstepDB.getAudioRecording(state.testId, part).then(blob => {
                if (blob) {
                    pill.classList.add("answered");
                }
            });
        }
    });
}

// ==========================================================================
// 12. Exam Submit & Scores Calculation
// ==========================================================================
async function submitExam(silent = false) {
    // 1. Stop global timer interval
    if (state.globalInterval) {
        clearInterval(state.globalInterval);
        state.globalInterval = null;
    }
    
    // Stop listening audios
    stopListeningAudio();
    stopSpeakingSubTimer();
    
    // Remove scroll lock if it was active
    document.body.classList.remove("lock-scroll");
    
    // 2. Save final answers to IndexedDB
    await VstepDB.saveAnswers(state.testId, state.answers);
    
    // 3. Score calculation
    let listScore = 0;
    let readScore = 0;
    
    // Listening
    state.testData.listening.forEach(part => {
        part.questions.forEach(q => {
            const userAns = state.answers.listening[q.id];
            if (userAns === q.correctAnswer) {
                listScore++;
            }
        });
    });
    
    // Reading
    state.testData.reading.parts.forEach(part => {
        part.questions.forEach(q => {
            const userAns = state.answers.reading[q.id];
            if (userAns === q.correctAnswer) {
                readScore++;
            }
        });
    });
    
    // 4. Update results dashboard score text elements
    DOM.scoreListeningVal.textContent = listScore;
    DOM.scoreReadingVal.textContent = readScore;
    
    // Set time nộp bài
    const now = new Date();
    document.getElementById("result-submit-time").textContent = `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')} - ${now.getDate()}/${now.getMonth()+1}/${now.getFullYear()}`;
    
    // 5. Swap screen to result dashboard
    DOM.examScreen.classList.remove("active");
    DOM.resultScreen.classList.add("active");
    
    // Hide details panel
    DOM.resultDetailsPanel.style.display = "none";
    
    // Attach buttons for detail listings (use onclick to avoid duplicate listeners on restart)
    document.querySelectorAll(".btn-view-skill-results").forEach(btn => {
        btn.onclick = () => {
            const skill = btn.dataset.target;
            document.querySelectorAll(".score-card").forEach(c => c.classList.remove("active-skill-card"));
            const parentCard = btn.closest(".score-card");
            if (parentCard) parentCard.classList.add("active-skill-card");
            renderResultDetails(skill);
        };
    });
    
    applyTeacherModeUI();
    if (!silent) {
        showToast("Bài thi của bạn đã được nộp!", "success");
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

// Helper: Render a single B1/B2 Speaking answer box (Miss Nguyet signature style)
function buildSpeakingLevelBox(level, htmlText, viText) {
    const isB1 = level === "b1";
    const badgeLabel = isB1 ? "B1 LEVEL" : "B2 LEVEL";
    const levelClass = isB1 ? "spk-level-b1" : "spk-level-b2";
    const badgeClass = isB1 ? "b1" : "b2";
    const accentColor = isB1 ? "#0284c7" : "#15803d";

    return `
        <div class="spk-level-box ${levelClass}" data-level="${level}">
            <div class="spk-level-top">
                <span class="spk-level-badge ${badgeClass}">${badgeLabel}</span>
                <button type="button" class="spk-tts-btn" onclick="playMockTestTTS(this)">
                    <i class="fa-solid fa-volume-high"></i> <span>Nghe đọc mẫu</span>
                </button>
            </div>
            <div class="spk-level-text">${htmlText}</div>
            ${viText ? `
            <div class="spk-trans-wrap">
                <button type="button" class="spk-trans-toggle" style="color:${accentColor};" onclick="toggleSpkTranslation(this)">
                    <i class="fa-solid fa-language"></i> <span>Vietnamese meaning</span> <i class="fa-solid fa-chevron-down spk-chevron"></i>
                </button>
                <div class="spk-trans-body" style="display:none;">${viText}</div>
            </div>` : ""}
        </div>
    `;
}

// Helper: Render rich Speaking Solution Card matching Miss Nguyet's SPEAKING MOCK TESTS UI
function buildSpeakingSolutionHTML(part) {
    const sd = part.solutionData;
    if (!sd) {
        return `
            <div class="model-solution-box">
                <p style="font-weight:800; color:var(--color-violet); margin-bottom:10px;"><i class="fa-solid fa-lightbulb"></i> Ý TƯỞNG GỢI Ý (SAMPLE SOLUTIONS):</p>
                <div>${part.solution || "Chưa có bài mẫu."}</div>
            </div>
        `;
    }

    let innerHTML = "";
    if (sd.type === "part1") {
        innerHTML = sd.topics.map((topic, tIdx) => `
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
    } else if (sd.type === "part2") {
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

        innerHTML = `
            <div class="spk-topic-card">
                <div class="spk-situation-banner">
                    <div class="spk-situation-meta">
                        <span class="spk-chosen-badge"><i class="fa-solid fa-star"></i> Phương án gợi ý: ${sd.chosenOption}</span>
                    </div>
                    <p class="spk-situation-vi"><strong>Tóm tắt tình huống:</strong> ${sd.situationVi}</p>
                </div>
                <div class="spk-levels-stack">
                    ${buildSpeakingLevelBox("b1", sd.b1, sd.b1Vi)}
                    ${buildSpeakingLevelBox("b2", sd.b2, sd.b2Vi)}
                </div>
                ${vocabHTML}
            </div>
        `;
    } else if (sd.type === "part3") {
        const followupsHTML = (sd.followups && sd.followups.length) ? `
            <div class="spk-topic-card" style="margin-top: 18px;">
                <div class="spk-topic-header spk-followup-header">
                    <i class="fa-solid fa-circle-question"></i>
                    <span>FOLLOW-UP QUESTIONS</span>
                    <span class="spk-topic-vi">(Câu hỏi mở rộng)</span>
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

        innerHTML = `
            <div class="spk-topic-card">
                <div class="spk-situation-banner">
                    <p class="spk-situation-vi"><strong>Tóm tắt chủ đề:</strong> ${sd.topicVi}</p>
                </div>
                <div class="spk-levels-stack">
                    ${buildSpeakingLevelBox("b1", sd.b1, sd.b1Vi)}
                    ${buildSpeakingLevelBox("b2", sd.b2, sd.b2Vi)}
                </div>
            </div>
            ${followupsHTML}
        `;
    }

    return `
        <div class="spk-solution-wrapper" data-part-id="${part.partId}">
            <div class="spk-solution-toolbar">
                <div class="spk-toolbar-title">
                    <i class="fa-solid fa-book-open-reader"></i> BÀI GIẢI MẪU CHI TIẾT (B1 &amp; B2)
                </div>
                <div class="spk-filter-pills">
                    <button type="button" class="spk-filter-btn active" data-filter="all" onclick="filterSpeakingLevel(this, 'all')">🔀 Cả B1 &amp; B2</button>
                    <button type="button" class="spk-filter-btn" data-filter="b1" onclick="filterSpeakingLevel(this, 'b1')">🌟 Chỉ B1</button>
                    <button type="button" class="spk-filter-btn" data-filter="b2" onclick="filterSpeakingLevel(this, 'b2')">🏆 Chỉ B2</button>
                </div>
            </div>
            <div class="spk-solution-body">
                ${innerHTML}
            </div>
        </div>
    `;
}

function renderResultDetails(skill) {
    // Stop any running TTS when switching result panels
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    DOM.resultDetailsPanel.style.display = "block";
    
    const panelTitle = DOM.detailsPanelTitle;
    const body = DOM.detailsPanelBody;
    
    body.innerHTML = "";
    
    if (skill === "listening") {
        panelTitle.innerHTML = `<i class="fa-solid fa-headphones text-violet"></i> Chi tiết bài làm - NGHE (LISTENING)`;
        
        let correctCount = 0, wrongCount = 0, skipCount = 0;
        state.testData.listening.forEach(part => {
            part.questions.forEach(q => {
                const ua = state.answers.listening[q.id];
                if (!ua) skipCount++;
                else if (ua === q.correctAnswer) correctCount++;
                else wrongCount++;
            });
        });
        const summaryBar = document.createElement("div");
        summaryBar.className = "result-summary-strip";
        summaryBar.innerHTML = `
            <span class="summary-chip chip-correct"><i class="fa-solid fa-circle-check"></i> Đúng: <strong>${correctCount}</strong></span>
            <span class="summary-chip chip-wrong"><i class="fa-solid fa-circle-xmark"></i> Sai: <strong>${wrongCount}</strong></span>
            <span class="summary-chip chip-skip"><i class="fa-solid fa-circle-minus"></i> Chưa làm: <strong>${skipCount}</strong></span>
        `;
        body.appendChild(summaryBar);

        state.testData.listening.forEach(part => {
            const partHeader = document.createElement("div");
            partHeader.className = "part-results-divider";
            partHeader.innerHTML = `<h4 class="result-part-heading heading-violet"><i class="fa-solid fa-layer-group"></i> ${(part.title || ("Part " + part.partId)).toUpperCase()}</h4>`;
            body.appendChild(partHeader);
            
            part.questions.forEach(q => {
                const qRow = document.createElement("div");
                const userAns = state.answers.listening[q.id];
                const isCorrect = userAns === q.correctAnswer;
                qRow.className = `result-detail-q-row result-q-card ${isCorrect ? "card-correct" : "card-incorrect"}`;
                
                const userAnsDisplay = userAns
                    ? `${userAns} (${q.options[ord(userAns)] || ""})`
                    : "Không trả lời";
                const correctAnsDisplay = `${q.correctAnswer} (${q.options[ord(q.correctAnswer)] || ""})`;
                
                qRow.innerHTML = `
                    <div class="result-q-meta">
                        <span class="result-q-num-pill">Câu hỏi ${q.id}</span>
                        <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                            <i class="fa-solid ${isCorrect ? "fa-check" : "fa-xmark"}"></i> ${isCorrect ? "Đúng" : (userAns ? "Sai" : "Chưa làm")}
                        </span>
                    </div>
                    <div class="result-q-prompt">${q.id}. ${q.question}</div>
                    ${q.translation ? `<p class="result-q-translation"><i class="fa-solid fa-language"></i> Dịch nghĩa: ${q.translation}</p>` : ""}
                    <div class="result-ans-info result-ans-grid">
                        <div class="ans-pill ${isCorrect ? "ans-pill-correct" : "ans-pill-wrong"}">
                            <span class="ans-pill-label">Lựa chọn của bạn:</span>
                            <strong>${userAnsDisplay}</strong>
                        </div>
                        <div class="ans-pill ans-pill-key">
                            <span class="ans-pill-label">Đáp án đúng:</span>
                            <strong>${correctAnsDisplay}</strong>
                        </div>
                    </div>
                    
                    <button type="button" class="toggle-transcript-btn" onclick="toggleResultTranscript(${q.id}, this)">
                        <i class="fa-solid fa-file-lines"></i> <span>Xem giải thích &amp; Transcript</span>
                    </button>
                    
                    <div id="transcript-box-${q.id}" class="result-transcript-box" style="display:none;">
                        <div class="transcript-block-title"><i class="fa-solid fa-headphones"></i> Audio Transcript &amp; Dẫn chứng:</div>
                        <div class="transcript-block-content">${q.transcript || ""}</div>
                        ${q.transcriptTranslation ? `
                        <div class="transcript-block-title" style="margin-top:14px;"><i class="fa-solid fa-language"></i> Bản dịch tiếng Việt:</div>
                        <div class="transcript-block-content transcript-vi">${q.transcriptTranslation}</div>` : ""}
                    </div>
                `;
                body.appendChild(qRow);
            });
        });
    } else if (skill === "reading") {
        panelTitle.innerHTML = `<i class="fa-solid fa-book-open text-emerald"></i> Chi tiết bài làm - ĐỌC (READING)`;
        
        let correctCount = 0, wrongCount = 0, skipCount = 0;
        state.testData.reading.parts.forEach(part => {
            part.questions.forEach(q => {
                const ua = state.answers.reading[q.id];
                if (!ua) skipCount++;
                else if (ua === q.correctAnswer) correctCount++;
                else wrongCount++;
            });
        });
        const summaryBar = document.createElement("div");
        summaryBar.className = "result-summary-strip";
        summaryBar.innerHTML = `
            <span class="summary-chip chip-correct"><i class="fa-solid fa-circle-check"></i> Đúng: <strong>${correctCount}</strong></span>
            <span class="summary-chip chip-wrong"><i class="fa-solid fa-circle-xmark"></i> Sai: <strong>${wrongCount}</strong></span>
            <span class="summary-chip chip-skip"><i class="fa-solid fa-circle-minus"></i> Chưa làm: <strong>${skipCount}</strong></span>
        `;
        body.appendChild(summaryBar);

        state.testData.reading.parts.forEach((part, idx) => {
            const safeTitle = part.title || `Reading Passage ${part.partId || (idx + 1)}`;
            const partHeader = document.createElement("div");
            partHeader.className = "part-results-divider";
            partHeader.innerHTML = `<h4 class="result-part-heading heading-emerald"><i class="fa-solid fa-book-open"></i> ${safeTitle.toUpperCase()}</h4>`;
            body.appendChild(partHeader);
            
            part.questions.forEach(q => {
                const qRow = document.createElement("div");
                const userAns = state.answers.reading[q.id];
                const isCorrect = userAns === q.correctAnswer;
                qRow.className = `result-detail-q-row result-q-card ${isCorrect ? "card-correct" : "card-incorrect"}`;
                
                const userAnsDisplay = userAns
                    ? `${userAns} (${q.options[ord(userAns)] || ""})`
                    : "Không trả lời";
                const correctAnsDisplay = `${q.correctAnswer} (${q.options[ord(q.correctAnswer)] || ""})`;
                
                qRow.innerHTML = `
                    <div class="result-q-meta">
                        <span class="result-q-num-pill">Câu hỏi ${q.id}</span>
                        <span class="result-badge ${isCorrect ? "correct" : "incorrect"}">
                            <i class="fa-solid ${isCorrect ? "fa-check" : "fa-xmark"}"></i> ${isCorrect ? "Đúng" : (userAns ? "Sai" : "Chưa làm")}
                        </span>
                    </div>
                    <div class="result-q-prompt">${q.id}. ${q.question}</div>
                    <div class="result-ans-info result-ans-grid">
                        <div class="ans-pill ${isCorrect ? "ans-pill-correct" : "ans-pill-wrong"}">
                            <span class="ans-pill-label">Lựa chọn của bạn:</span>
                            <strong>${userAnsDisplay}</strong>
                        </div>
                        <div class="ans-pill ans-pill-key">
                            <span class="ans-pill-label">Đáp án đúng:</span>
                            <strong>${correctAnsDisplay}</strong>
                        </div>
                    </div>
                `;
                body.appendChild(qRow);
            });
        });
    } else if (skill === "writing") {
        panelTitle.innerHTML = `<i class="fa-solid fa-pen-nib text-amber"></i> Bài làm của thí sinh &amp; Bài mẫu - VIẾT (WRITING)`;
        
        state.testData.writing.parts.forEach(part => {
            const rawResponse = (state.answers.writing[part.partId.toString()] || "").trim();
            const userResponse = rawResponse || "Không làm bài";
            const wordCount = rawResponse ? rawResponse.split(/\s+/).filter(w => w.length > 0).length : 0;
            const minWords = part.partId === 1 ? 120 : 250;
            const metTarget = wordCount >= minWords;
            
            const div = document.createElement("div");
            div.className = "writing-response-view";
            div.innerHTML = `
                <h4 class="result-part-heading heading-amber"><i class="fa-solid fa-pen-fancy"></i> ${part.title}</h4>
                <div class="result-sub-label"><i class="fa-solid fa-file-lines"></i> ĐỀ BÀI:</div>
                <div class="prompt-text-box result-prompt-card">${part.prompt}</div>
                <div class="result-sub-label" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                    <span><i class="fa-solid fa-user-pen"></i> BÀI LÀM CỦA BẠN:</span>
                    <span class="word-count-pill ${metTarget ? "wc-good" : "wc-low"}">
                        ${wordCount} từ (Yêu cầu tối thiểu: ${minWords} từ)
                    </span>
                </div>
                <textarea readonly class="result-user-textarea">${escapeHtmlSafe(userResponse)}</textarea>
                
                <div class="model-solution-wrapper">
                    <div class="model-solution-header">
                        <div class="model-solution-title">
                            <i class="fa-solid fa-lightbulb text-amber"></i> BÀI GIẢI MẪU THAM KHẢO (B1 &amp; B2)
                        </div>
                        <div class="solution-tabs">
                            <button type="button" class="tab-btn active-b1" data-target="b1-${part.partId}">🌟 Trình độ B1</button>
                            ${part.solutionB2 ? `<button type="button" class="tab-btn" data-target="b2-${part.partId}">🏆 Trình độ B2</button>` : ""}
                        </div>
                    </div>

                    <div class="tab-content" id="b1-${part.partId}">
                        <div class="sol-section-block">
                            <div class="sol-block-badge badge-b1"><i class="fa-solid fa-star"></i> Bài viết mẫu B1</div>
                            <div class="sol-essay-box essay-b1">${part.solutionB1 || ""}</div>
                        </div>
                        ${part.vocabularyB1 ? `
                        <div class="sol-section-block">
                            <div class="sol-block-badge badge-vocab"><i class="fa-solid fa-bookmark"></i> Từ vựng ghi điểm B1</div>
                            <div class="sol-vocab-box">${part.vocabularyB1}</div>
                        </div>` : ""}
                        <div class="sol-section-block">
                            <button type="button" class="spk-trans-toggle" style="color:#0284c7;" onclick="toggleSpkTranslation(this)">
                                <i class="fa-solid fa-language"></i> <span>Xem bản dịch tiếng Việt B1</span> <i class="fa-solid fa-chevron-down spk-chevron"></i>
                            </button>
                            <div class="sol-translation-box" style="display:none;">${part.translationB1 || ""}</div>
                        </div>
                    </div>

                    ${part.solutionB2 ? `
                    <div class="tab-content" id="b2-${part.partId}" style="display: none;">
                        <div class="sol-section-block">
                            <div class="sol-block-badge badge-b2"><i class="fa-solid fa-trophy"></i> Bài viết mẫu B2</div>
                            <div class="sol-essay-box essay-b2">${part.solutionB2}</div>
                        </div>
                        ${part.vocabularyB2 ? `
                        <div class="sol-section-block">
                            <div class="sol-block-badge badge-vocab"><i class="fa-solid fa-bookmark"></i> Từ vựng ghi điểm B2</div>
                            <div class="sol-vocab-box">${part.vocabularyB2}</div>
                        </div>` : ""}
                        <div class="sol-section-block">
                            <button type="button" class="spk-trans-toggle" style="color:#15803d;" onclick="toggleSpkTranslation(this)">
                                <i class="fa-solid fa-language"></i> <span>Xem bản dịch tiếng Việt B2</span> <i class="fa-solid fa-chevron-down spk-chevron"></i>
                            </button>
                            <div class="sol-translation-box" style="display:none;">${part.translationB2 || ""}</div>
                        </div>
                    </div>` : ""}
                </div>
            `;
            body.appendChild(div);

            const tabBtns = div.querySelectorAll(".tab-btn");
            tabBtns.forEach(btn => {
                btn.addEventListener("click", () => {
                    tabBtns.forEach(b => b.classList.remove("active-b1", "active-b2"));
                    btn.classList.add(btn.textContent.includes("B1") ? "active-b1" : "active-b2");

                    div.querySelectorAll(".tab-content").forEach(c => c.style.display = "none");
                    const targetId = btn.getAttribute("data-target");
                    const targetEl = div.querySelector(`#${targetId}`);
                    if (targetEl) targetEl.style.display = "block";
                });
            });
        });
    } else if (skill === "speaking") {
        panelTitle.innerHTML = `<i class="fa-solid fa-microphone-lines text-pink"></i> Bài thu âm &amp; Bài mẫu chi tiết - NÓI (SPEAKING)`;
        
        state.testData.speaking.parts.forEach(part => {
            const div = document.createElement("div");
            div.className = "speaking-audio-view";
            
            const audioId = `speaking-playback-audio-${part.partId}`;
            
            div.innerHTML = `
                <h4 class="result-part-heading heading-pink"><i class="fa-solid fa-microphone-lines"></i> ${part.title}</h4>
                <div class="result-sub-label"><i class="fa-solid fa-file-lines"></i> ĐỀ BÀI:</div>
                <div class="prompt-text-box result-prompt-card">${part.prompt}</div>
                <div class="result-sub-label"><i class="fa-solid fa-waveform-lines fa-microphone"></i> BẢN THU ÂM CỦA BẠN:</div>
                <div id="speaking-playback-container-${part.partId}" class="result-audio-card">
                    <p class="text-muted" style="font-size:13px; font-style:italic;"><i class="fa-solid fa-spinner animate-pulse"></i> Đang tải file thu âm từ IndexedDB...</p>
                </div>
                
                ${buildSpeakingSolutionHTML(part)}
            `;
            body.appendChild(div);
            
            // Fetch audio blob from IndexedDB and render audio element
            VstepDB.getAudioRecording(state.testId, part.partId).then(blob => {
                const container = document.getElementById(`speaking-playback-container-${part.partId}`);
                if (!container) return;
                if (blob) {
                    const audioUrl = URL.createObjectURL(blob);
                    container.innerHTML = `<audio controls id="${audioId}" src="${audioUrl}"></audio>`;
                } else {
                    container.innerHTML = `<p class="text-red" style="font-size:13px; font-weight:600; margin:0;"><i class="fa-solid fa-triangle-exclamation"></i> Không có bản thu âm cho phần này.</p>`;
                }
            });
        });
    }
    
    // Scroll details panel into view
    DOM.resultDetailsPanel.scrollIntoView({ behavior: "smooth" });
}

// Global script helpers
window.toggleResultTranscript = function(qid, btnEl) {
    const box = document.getElementById(`transcript-box-${qid}`);
    if (box) {
        const isHidden = box.style.display === "none";
        box.style.display = isHidden ? "block" : "none";
        if (btnEl) {
            const span = btnEl.querySelector("span");
            if (span) span.textContent = isHidden ? "Ẩn giải thích & Transcript" : "Xem giải thích & Transcript";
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

        const normNoTone = studentName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d");
        const normClassNoTone = studentClass.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
        if (normNoTone.includes("gia tue") || normNoTone.replace(/\s+/g, "").includes("giatue") || normClassNoTone.trim() === "b2") {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = 'Tài khoản học viên "Gia Tuệ" hiện đã bị KHÓA! Vui lòng liên hệ Giáo viên (Cô Nguyệt).';
            shakeLockCard();
            DOM.lockStudentName.focus();
            return;
        }
        
        const upperName = studentName.toUpperCase();
        const upperClass = studentClass.toUpperCase();
        const isTeacher = isTeacherAccount(studentName, studentClass);
        
        const bannedClasses = ['CB201', 'CB202', 'B220'];
        if (!isTeacher && bannedClasses.includes(upperClass)) {
            DOM.lockErrorMsg.style.display = "flex";
            DOM.lockErrorText.textContent = `Lớp ${studentClass} đã kết thúc khóa học và không được phép đăng nhập!`;
            shakeLockCard();
            DOM.lockStudentClass.focus();
            return;
        }

        const isCorrectPassword = (
            isTeacher ||
            (TEST_PASSWORDS[accountId] && TEST_PASSWORDS[accountId].toLowerCase() === password.toLowerCase()) ||
            ['STUDYHARD', 'VSTEPSEPTEMBER', 'PTMN2896', 'PTMN2412', 'PTMN2805'].includes(password.toUpperCase())
        );
        
        if (!isTeacher) {
            const roster = VALID_STUDENTS[upperClass] || [];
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
                DOM.lockErrorText.textContent = `Họ và tên "${studentName}" không có trong danh sách lớp ${studentClass}! Vui lòng kiểm tra lại họ và tên có dấu.`;
                shakeLockCard();
                DOM.lockStudentName.focus();
                return;
            }
        }

        if (isCorrectPassword) {
            // Correct password
            const testId = accountId.replace("VSTEP", "VSTEPTEST"); // e.g. "VSTEP01" -> "VSTEPTEST01"
            
            sessionStorage.setItem("unlocked_test_" + testId, "true");
            sessionStorage.setItem("unlocked_active_test", testId);
            sessionStorage.setItem("unlocked_student_name", studentName);
            sessionStorage.setItem("unlocked_student_class", studentClass);
            sessionStorage.setItem("unlocked_candidate_account", accountId);
            localStorage.setItem("vstep_student_name", studentName);
            localStorage.setItem("vstep_student_class", studentClass);
            
            state.testId = testId;
            state.candidateCode = testId;
            state.candidateName = studentName;
            state.candidateClass = studentClass;
            state.candidateAccount = accountId;
            state.isTeacher = isTeacher;
            
            // Send login record to Google Form (skip for Teacher accounts to keep student sheet clean)
            if (!isTeacher) {
                sendLoginToGoogleForm(studentName, studentClass, accountId);
            }
            
            // Clear password field
            DOM.lockPassword.value = "";
            
            // Hide lock screen overlay, show prep screen
            DOM.lockScreen.classList.remove("active");
            DOM.prepScreen.classList.add("active");
            
            // Load and init data
            await initUnlockedExam();
            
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
        
        if (!state.isTeacher && state.listeningAudioPlayed[state.activePart]) {
            showToast("Bạn đã nghe bài này rồi. Thí sinh chỉ được nghe 1 lần.", "warning");
            return;
        }

        // Teacher Freedom Mode: toggle pause/play
        if (state.isTeacher && state.listeningAudioElement && !state.listeningAudioElement.paused) {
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
                if (state.isTeacher) {
                    DOM.btnListeningPlay.innerHTML = "<i class='fa-solid fa-rotate-right'></i>";
                    showToast("Đã phát hết băng Audio (GV có thể bấm nghe lại bất cứ lúc nào).", "info");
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
            DOM.btnListeningPlay.innerHTML = state.isTeacher ? "<i class='fa-solid fa-pause'></i>" : "<i class='fa-solid fa-volume-high'></i>";
            if (!state.isTeacher) showToast("Bắt đầu phát Audio bài nghe...", "info");
        }).catch(err => {
            console.error("Audio play error:", err);
            showToast("Không thể phát audio: " + err.message, "error");
        });
    });

    // Teacher seekable timeline click for single player (Part 1)
    const topSingleTimeline = document.querySelector("#listening-single-player .listening-player-timeline");
    if (topSingleTimeline) {
        topSingleTimeline.addEventListener("click", (e) => {
            if (!state.isTeacher) return;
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
