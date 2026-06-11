// ===== TYPING EFFECT =====
const text = ["Full Stack Developer", "MERN Developer"];
let i = 0, j = 0;
let current = "";
let isDeleting = false;

function type() {
  if (!isDeleting && j <= text[i].length) {
    current = text[i].substring(0, j++);
  } else if (isDeleting && j >= 0) {
    current = text[i].substring(0, j--);
  }

  const typingEl = document.querySelector(".typing");
  if (typingEl) typingEl.innerText = current;

  if (j === text[i].length) isDeleting = true;
  if (j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();


// ===== CONTACT FORM (REAL + SUCCESS UI) =====
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

if (form) {
  form.addEventListener("submit", function () {
    // ⚠️ preventDefault NAHI lagana (Formspree ke liye)

    // thoda delay for smooth feel
    setTimeout(() => {
      if (successMsg) successMsg.style.display = "block";
    }, 500);

    // auto hide
    setTimeout(() => {
      if (successMsg) successMsg.style.display = "none";
    }, 3000);
  });
}