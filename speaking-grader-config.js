// ============================================================================
// CẤU HÌNH SUPABASE CHO TÍNH NĂNG CHẤM ĐIỂM SPEAKING — VSTEP MOCK TESTS (4 KỸ NĂNG)
// ============================================================================
// Kết nối chung dự án Supabase & Trang Giáo viên của Miss Nguyệt.
// Hẹn giờ trả bài sửa chi tiết sau 4 tiếng.
// ============================================================================

window.VSTEP_SPEAKING_GRADER_CONFIG = {
  url: "https://fgovkepicbypvjvpcvvh.supabase.co",
  anonKey: "sb_publishable_J7qL3xx5El3vdZSANHz2tw_8olX8ejq",
  edgeFunctionName: "grade-mock-speaking",
  releaseDelayHours: 4,
  teacherEmail: "nguyetphamforwork@gmail.com",
  teacherPageUrl: "https://englishwithmsnguyet-dev.github.io/vstepspeakingmocktests/teacher-grading.html"
};
