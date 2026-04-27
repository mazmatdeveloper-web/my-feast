function cta() {
    alert("Thanks for getting started 🚀");
  }
  
  function sendForm(e) {
    e.preventDefault();
    alert("Message sent successfully ✔");
  }
  
  function toggleMenu() {
    const nav = document.getElementById("nav");
    if (nav.style.display === "flex") {
      nav.style.display = "none";
    } else {
      nav.style.display = "flex";
    }
  }