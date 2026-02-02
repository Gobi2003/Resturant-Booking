document.addEventListener("DOMContentLoaded", () => {
  const timeSelect = document.getElementById("time");
  const tableInputs = document.querySelectorAll("input[name='table']");
  const bookingForm = document.getElementById("bookingForm");
  const confirmation = document.getElementById("confirmation");
  const seatCounter = document.getElementById("seatCounter");
  const durationSelect = document.getElementById("duration");
  const maxOnlineSeats = 16;

  const slots = ["06:00","06:30","07:00","07:30","08:00","08:30","09:00"];
  slots.forEach(time => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.appendChild(option);
  });

  function updateSeats() {
    const selectedTables = [...document.querySelectorAll("input[name='table']:checked")];
    let totalSeats = selectedTables.reduce((sum, t) => sum + parseInt(t.dataset.seats), 0);
    seatCounter.textContent = `Seats selected: ${totalSeats} / ${maxOnlineSeats}`;

    tableInputs.forEach(input => {
      if (!input.checked) {
        if (totalSeats + parseInt(input.dataset.seats) > maxOnlineSeats) {
          input.disabled = true;
          input.parentElement.classList.add("disabled");
        } else {
          input.disabled = false;
          input.parentElement.classList.remove("disabled");
        }
      }
    });
  }

  tableInputs.forEach(input => input.addEventListener("change", updateSeats));
  updateSeats();

  
  bookingForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const contact = document.getElementById("contact").value;
    const date = document.getElementById("date").value;
    const time = timeSelect.value;
    const duration = durationSelect.value;

    const tables = [...document.querySelectorAll("input[name='table']:checked")].map(t => {
      return `${t.value} (${t.dataset.seats} seats, ₹${t.dataset.price})`;
    });

    if (!name || !email || !contact || tables.length === 0) {
      alert("Please fill all fields and select at least one table.");
      return;
    }
    function toMinutes(t) {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    }
    
    const tMinutes = toMinutes(time);
    if (tMinutes >= 480 && tMinutes < 540) {  
      alert("Peak hour booking: Please arrive within 10 minutes of your booking time or your table may be given to walk-in customers.");
    } 
    confirmation.style.display = "block";
    confirmation.innerHTML = `
      Booking Confirmed!<br>
       Name: ${name}<br>
       Email: ${email}<br>
       Contact: ${contact}<br>
       Date: ${date}<br>
       Time: ${time}<br>
       Duration: ${duration} mins<br>
       Tables: ${tables.join(", ")}
    `;

    bookingForm.reset();
    seatCounter.textContent = `Seats selected: 0 / ${maxOnlineSeats}`;
  });
});
