// Slideshow
let slideIndex = 0;
function showSlides() {
  const slides = document.getElementsByClassName("mySlides");
  for (let slide of slides) slide.style.display = "none";

  slideIndex = (slideIndex + 1 > slides.length) ? 1 : slideIndex + 1;
  slides[slideIndex - 1].style.display = "block";

  setTimeout(showSlides, 4000);
}
showSlides();

// Modal & Tickets
const modal = document.getElementById("ticketModal");
const payBtn = document.getElementById("payBtn");

function openModal() {
  modal.style.display = "block";
}

document.querySelectorAll("#ticketModal .w3-button").forEach(btn => {
  if (btn.id !== "payBtn") {
    btn.addEventListener("click", () => modal.style.display = "none");
  }
});

payBtn.addEventListener("click", () => {
  const count = parseInt(document.getElementById("ticketCount").value);
  const email = document.getElementById("ticketEmail").value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let messageBox = document.getElementById("ticketMessage");
  if (!messageBox) {
    messageBox = document.createElement("div");
    messageBox.id = "ticketMessage";
    messageBox.style.marginTop = "10px";
    document.querySelector("#ticketModal .w3-container").appendChild(messageBox);
  }

  if (isNaN(count) || count <= 0 || !emailRegex.test(email)) {
    messageBox.style.color = "red";
    messageBox.innerHTML = "Please enter valid data!";
    return;
  }

  const total = count * 15;
  messageBox.style.color = "green";
  messageBox.innerHTML = `Price: $${total} <br> Successful transaction ✅`;
});

// Comments
const commentsData = [
  {name: "Alice Johnson", date: "Feb 20, 2026", text: "Loved the band! Amazing performance."},
  {name: "Mark Smith", date: "Feb 22, 2026", text: "Great atmosphere, will definitely come again."},
  {name: "Sophia Lee", date: "Feb 25, 2026", text: "Tickets were easy to buy and the show was fantastic."}
];

const commentsContainer = document.getElementById("commentsContainer");
commentsData.forEach(comment => {
  const div = document.createElement("div");
  div.className = "w3-third w3-margin-bottom";
  div.innerHTML = `
    <div class="w3-card w3-padding">
      <p><b>${comment.name}</b></p>
      <p class="w3-opacity">${comment.date}</p>
      <p>${comment.text}</p>
    </div>
  `;
  commentsContainer.appendChild(div);
});

// Tour
const tourData = [
  { city: "New York", date: "Sat 27 Sep 2026", text: "Explosive rock energy lights up New York.", img: "assets/img/newyork.jpg" },
  { city: "Paris", date: "Fri 30 Oct 2026", text: "Raw riffs ignite Parisian night vibes.", img: "assets/img/paris.jpg" },
  { city: "San Francisco", date: "Thu 3 Nov 2026", text: "Thrilling guitars electrify San Francisco crowd.", img: "assets/img/sanfran.jpg" }
];

const tourContainer = document.getElementById("tourContainer");
tourData.forEach(tour => {
  const div = document.createElement("div");
  div.className = "w3-third w3-margin-bottom";
  div.innerHTML = `
    <img src="${tour.img}" alt="${tour.city}" style="width:100%" class="w3-hover-opacity">
    <div class="w3-container w3-white">
      <p><b>${tour.city}</b></p>
      <p class="w3-opacity">${tour.date}</p>
      <p>${tour.text}</p>
      <button class="w3-button w3-black w3-margin-bottom buyTicket">Buy Tickets</button>
    </div>
  `;
  tourContainer.appendChild(div);
});


document.querySelectorAll(".buyTicket").forEach(btn => btn.addEventListener("click", openModal));

// Contact form
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const consent = document.getElementById("dataConsent").checked;

  const nameRegex = /^[A-Za-zČĆŽŠĐčćžšđ\s]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let errors = [];
  if (!name || !nameRegex.test(name)) errors.push("Name must have at least 3 letters");
  if (!email || !emailRegex.test(email)) errors.push("Invalid email format");
  if (!message || message.length < 10) errors.push("Message must be at least 10 characters");
  if (!consent) errors.push("You must accept data sharing");

  let errorBox = document.getElementById("formErrors");
  let successBox = document.getElementById("formSuccess");

  if (errors.length > 0) {
    if (!errorBox) {
      errorBox = document.createElement("div");
      errorBox.id = "formErrors";
      errorBox.style.color = "red";
      errorBox.style.marginTop = "10px";
      form.appendChild(errorBox);
    }
    errorBox.innerHTML = errors.join("<br>");
    successBox?.remove();
  } else {
    if (!successBox) {
      successBox = document.createElement("div");
      successBox.id = "formSuccess";
      successBox.style.color = "green";
      successBox.style.marginTop = "10px";
      form.appendChild(successBox);
    }
    successBox.innerHTML = "Message successfully sent!";
    errorBox?.remove();
    form.reset();
  }
});

//Validation
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function validateInput(input, regex = null) {
  if (!input.value.trim()) {
    input.style.border = "2px solid red";
    return false;
  }
  if (regex && !regex.test(input.value)) {
    input.style.border = "2px solid red";
    return false;
  }
  input.style.border = "2px solid green";
  return true;
}

nameInput.addEventListener("keyup", () => validateInput(nameInput, /^[A-Za-zČĆŽŠĐčćžšđ\s]{3,}$/));
emailInput.addEventListener("keyup", () => validateInput(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/));
messageInput.addEventListener("keyup", () => validateInput(messageInput));

// Search icon
const searchIcon = document.querySelector(".fa-search").parentElement;
const searchBox = document.getElementById("searchBox");

searchIcon.addEventListener("click", (e) => {
  e.preventDefault();
  searchBox.classList.toggle("w3-hide");
  searchBox.querySelector("input").focus();
});