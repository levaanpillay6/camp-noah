// SEARCH FUNCTION
document.getElementById("searchBtn").addEventListener("click", function() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let sections = document.querySelectorAll("section");
  sections.forEach(sec => {
    if (sec.textContent.toLowerCase().includes(query)) {
      sec.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// SCROLL TO TOP BUTTON
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = () => {
  if (document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

scrollBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Your message has been sent! (You can later link this to an email API)");
});
