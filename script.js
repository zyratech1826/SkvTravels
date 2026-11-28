const WHATSAPP_NUMBER = "ADD_BUSINESS_NUMBER";
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.getElementById("menu"), nav = document.getElementById("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

function sendWhatsApp(message) {
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert("WhatsApp is not configured yet. Add the business number in script.js.");
    return;
  }
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
}
document.querySelectorAll(".enquiry").forEach(a => a.addEventListener("click", () => {
  document.getElementById("cChoice").value = a.dataset.choice;
}));
document.querySelectorAll(".package-link").forEach(a => a.addEventListener("click", () => {
  document.getElementById("cChoice").value = "Tour Package";
  document.getElementById("cMessage").value = "I am interested in: " + a.dataset.choice;
}));
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const choice = document.getElementById("cChoice").value;
  const message = document.getElementById("cMessage").value.trim();
  sendWhatsApp(`Hello Vishnu Travels!\nName: ${name}\nContact: ${phone}\nRequirement: ${choice}\nTravel details: ${message}`);
});
document.getElementById("reviewForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("rName").value.trim();
  const rating = Number(document.getElementById("rRating").value);
  const text = document.getElementById("rText").value.trim();
  const card = document.createElement("article"); card.className = "review";
  const stars = document.createElement("b"); stars.className = "stars"; stars.textContent = "★".repeat(rating) + "☆".repeat(5-rating);
  const p = document.createElement("p"); p.textContent = "“" + text + "”";
  const strong = document.createElement("strong"); strong.textContent = name;
  const small = document.createElement("small"); small.textContent = "New review · temporary preview";
  card.append(stars,p,strong,small); document.getElementById("reviewList").prepend(card);
  document.getElementById("rMessage").textContent = "Thank you! This is a temporary preview in this browser. Connect a backend or form service to store reviews permanently.";
  e.target.reset();
});
