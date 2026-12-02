const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const slides = [
  {
    eyebrow: "LEARN · INNOVATE · EXCEL",
    title: "Welcome to <span>Nexus</span> Institute of Technology",
    subtitle: "Building tomorrow's innovators, today.",
  },
  {
    eyebrow: "ACADEMIC EXCELLENCE",
    title: "Explore <span>Technology</span> &amp; Applied Sciences",
    subtitle: "Practical programs built for modern careers and research.",
  },
  {
    eyebrow: "CAMPUS &amp; ODEL",
    title: "Connected <span>Learning</span> Community",
    subtitle:
      "Access library resources, student portals, and campus activities.",
  },
];

let currentSlide = 0;
const heroEyebrow = document.getElementById("heroEyebrow");
const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");
const slideIndicator = document.getElementById("slideIndicator");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

function renderSlide(index) {
  if (!heroEyebrow || !heroTitle || !heroSubtitle) return;
  heroEyebrow.innerHTML = slides[index].eyebrow;
  heroTitle.innerHTML = slides[index].title;
  heroSubtitle.textContent = slides[index].subtitle;
  if (slideIndicator) {
    slideIndicator.textContent = `Slide ${index + 1} of ${slides.length}`;
  }
}

if (prevSlide && nextSlide) {
  prevSlide.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide(currentSlide);
  });

  nextSlide.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide(currentSlide);
  });
}

const quickCheckForm = document.getElementById("quickCheckForm");

if (quickCheckForm) {
  quickCheckForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document
      .getElementById("checkEmail")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("checkPassword").value;
    const result = document.getElementById("checkResult");

    if (!email.endsWith(".edu")) {
      result.style.color = "#fca5a5";
      result.textContent = "Refused: Email must end with .edu";
      return;
    }

    if (password.length < 6) {
      result.style.color = "#fca5a5";
      result.textContent = "Refused: Password must be at least 6 characters.";
      return;
    }

    result.style.color = "#86efac";
    result.textContent = "Accepted: Valid .edu email and password.";
  });
}
const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
  admissionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("applicantName").value.trim();
    const program = document.getElementById("programSelect").value;
    const mode = document.getElementById("studyMode").value;
    const status = document.getElementById("admissionStatus");

    if (name.length < 2 || !program) {
      status.style.color = "#b91c1c";
      status.textContent = "Please enter your full name and select a program.";
      return;
    }

    status.style.color = "#15803d";
    status.textContent = `Application received for ${name} (${program} — ${mode}).`;
    admissionForm.reset();
  });
}
