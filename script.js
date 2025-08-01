document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('jadwalForm');
  const calendarEl = document.getElementById('calendar');

  // Ambil data jadwal dari localStorage
  let savedEvents = JSON.parse(localStorage.getItem("jadwalPasien") || "[]");

  // Dapatkan tanggal hari ini dalam format YYYY-MM-DD
  const today = new Date().toISOString().split("T")[0];

  // Filter: hanya simpan event yang tanggalnya hari ini atau ke depan
  const filteredEvents = savedEvents.filter(event => event.start >= today);

  // Jika ada event yang dihapus, update localStorage
  if (filteredEvents.length !== savedEvents.length) {
    localStorage.setItem("jadwalPasien", JSON.stringify(filteredEvents));
    alert("Jadwal yang sudah lewat telah dihapus otomatis.");
  }

  // Inisialisasi kalender
  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    height: 600,
    events: filteredEvents
  });

  calendar.render();

  // Ketika form disubmit
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const keterangan = document.getElementById('keterangan').value;

    const newEvent = {
      title: `${nama} - ${keterangan}`,
      start: tanggal
    };

    // Tambahkan ke kalender
    calendar.addEvent(newEvent);

    // Tambahkan ke localStorage
    filteredEvents.push(newEvent);
    localStorage.setItem("jadwalPasien", JSON.stringify(filteredEvents));

    form.reset();
  });
});
