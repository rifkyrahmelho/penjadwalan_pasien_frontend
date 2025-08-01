document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('jadwalForm');
  const calendarEl = document.getElementById('calendar');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    height: 600,
    events: JSON.parse(localStorage.getItem("jadwalPasien") || "[]")
  });

  calendar.render();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const keterangan = document.getElementById('keterangan').value;

    const newEvent = {
      title: `${nama} - ${keterangan}`,
      start: tanggal
    };

    calendar.addEvent(newEvent);

    // Simpan ke localStorage
    const savedEvents = JSON.parse(localStorage.getItem("jadwalPasien") || "[]");
    savedEvents.push(newEvent);
    localStorage.setItem("jadwalPasien", JSON.stringify(savedEvents));

    form.reset();
  });
});
