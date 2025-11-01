// ===== MAIN SCRIPT =====
document.addEventListener("DOMContentLoaded", () => {

  // ===== HAMBURGER MENU =====
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      hamburger.classList.toggle("active");
    });
  }

  // ===== BOOKING FORM =====
  const bookingForm = document.getElementById("bookingForm");
  const bookingItems = document.getElementById("bookingItems");

  if (bookingForm && bookingItems) {
    // Load stored bookings
    const storedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    displayBookings(storedBookings);

    // Handle form submission
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const booking = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        service: document.getElementById("service").value,
        date: document.getElementById("date").value,
      };

      // Basic validation
      if (!booking.name || !booking.phone || !booking.service || !booking.date) {
        alert("Please fill in all fields.");
        return;
      }

      // Save booking
      storedBookings.push(booking);
      localStorage.setItem("bookings", JSON.stringify(storedBookings));

      // Reset form and update display
      bookingForm.reset();
      displayBookings(storedBookings);

      // Confirmation
      alert("Appointment booked successfully!");
    });
  }

  // ===== DISPLAY BOOKINGS =====
  function displayBookings(bookings) {
    if (!bookingItems) return;

    bookingItems.innerHTML = "<h3>Your Appointments</h3><ul></ul>";
    const ul = bookingItems.querySelector("ul");

    bookings.forEach((b, i) => {
      const li = document.createElement("li");
      li.textContent = `${b.name} - ${b.service} on ${new Date(b.date).toLocaleString()}`;
      li.style.cursor = "pointer";

      // Show full details when clicked
      li.addEventListener("click", () => {
        alert(
          `Appointment Details:\n\n` +
          `Name: ${b.name}\n` +
          `Phone: ${b.phone}\n` +
          `Service: ${b.service}\n` +
          `Date: ${new Date(b.date).toLocaleString()}`
        );
      });

      ul.appendChild(li);
    });
  }

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you! Your message has been sent.");
      contactForm.reset();
    });
  }

});


