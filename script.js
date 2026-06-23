// Smooth scroll
function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth"
  });
}

// Booking
function bookNow() {
  let name = document.getElementById("name").value;
  let date = document.getElementById("date").value;

  if (name === "" || date === "") {
    document.getElementById("msg").innerText = "Fill all details!";
  } else {
    document.getElementById("msg").innerText =
      "Booked for " + name + " on " + date;
  }
}

// Dark Mode
function toggleTheme() {
  document.body.classList.toggle("dark");
}