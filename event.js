// Data contoh. Gunakan format ISO 8601 dengan offset zona waktu.
const wedding = {
  couple: ["Aruna", "Banyu"],
  message: "Kami akan menikah. Dengan penuh sukacita, kami mengundang Anda untuk hadir dan berbagi kebahagiaan bersama keluarga kami.",
  zone: "Asia/Makassar",
  sessions: [
    { name: "Akad nikah", place: "Pendopo Taman Melati", start: "2028-10-14T08:00:00+08:00", end: "2028-10-14T09:00:00+08:00" },
    { name: "Resepsi", place: "Balai Taman Melati", start: "2028-10-14T11:00:00+08:00", end: "2028-10-14T14:00:00+08:00" }
  ]
};
if (typeof module !== "undefined") module.exports = wedding;
