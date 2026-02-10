"use strict";

// عناصر الصفحة
const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");

const MAX_IMAGES = 5;
let noCount = 0;
let play = true;

// ✅ Initialize EmailJS with your Public Key
emailjs.init("Vbt2AgZ5FxakmbvqS");

// Button listeners
yesButton.addEventListener("click", onYesClick);
noButton.addEventListener("click", onNoClick);

// ✅ YES button sends email automatically
function onYesClick() {
  titleElement.textContent = "Yayyy!! Thanks Fiona 🥰";
  buttonsContainer.classList.add("hidden");
  changeImageSafe("yes");

  // Template variables must match EmailJS template
  const templateParams = {
    title: "Valentine Answer 💖",
    name: "Someone clicked YES!",
    time: new Date().toLocaleString(),
    message: "They clicked YES! 🥰",
    email: "christiankenneth82@gmail.com",
    no_count: noCount,
    page_url: window.location.href,
  };

  // ✅ Send Email
  emailjs
    .send("service_2yb47ve", "template_y5ew7pj", templateParams)
    .then(() => {
      console.log("💌 Email sent successfully!");
    })
    .catch((error) => {
      console.error("❌ Email failed:", error);
    });
}

// NO button does nothing except cat reactions
function onNoClick() {
  if (!play) return;

  noCount++;

  const imageIndex = Math.min(noCount, MAX_IMAGES);
  changeImage(imageIndex);

  resizeYesButton();
  updateNoButtonText();

  if (noCount >= MAX_IMAGES) play = false;
}

// YES button grows bigger
function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.fontSize);
  yesButton.style.fontSize = `${fontSize * 1.6}px`;
}

// Messages for NO button
function getNoMessage(count) {
  const messages = [
    "No",
    "Are you sure?",
    "Fiona please",
    "Pleasee :(( Kas a ra bitaw Valentine's Day sa isa ka tuig",
    "Sayang ang imong valentine's day ug wala ko :(((",
    "Awits bawi nalang next life :((((((",
  ];

  return messages[Math.min(count, messages.length - 1)];
}

// Change cat image
function changeImage(image) {
  catImg.src = `img/cat-${image}.jpg`;
}

// Safe image changer (fallback)
function changeImageSafe(image) {
  const img = new Image();
  const path = `img/cat-${image}.jpg`;

  img.onload = () => (catImg.src = path);
  img.onerror = () => (catImg.src = "img/cat-0.jpg");

  img.src = path;
}

// Update NO button text
function updateNoButtonText() {
  noButton.textContent = getNoMessage(noCount);
}
