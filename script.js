// Dark Mode Toggle
const toggleBtn = document.getElementById("dark-mode-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.innerHTML = document.body.classList.contains("dark")
    ? '<iconify-icon icon="ph:sun"></iconify-icon>'
    : '<iconify-icon icon="ph:moon"></iconify-icon>';
});

// Scroll to Top
const scrollBtn = document.getElementById("scrollTop");
window.onscroll = () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Search Form Validation
document.getElementById("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const destination = document.getElementById("destination").value.trim();
  const date = document.getElementById("date").value.trim();
  const budget = document.getElementById("budget").value.trim();

  if (!destination || !date || !budget) {
    alert("Please fill in all fields.");
  } else {
    alert(`Searching trips for ${destination} on ${date} within $${budget}`);
  }
});
