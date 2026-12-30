// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// ===============================
// CLOSE MENU AFTER CLICKING LINK
// ===============================

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ===============================
// RESUME VIEWER MODAL
// ===============================

const openResume = document.getElementById("openResume");
const closeResume = document.getElementById("closeResume");
const resumeModal = document.getElementById("resumeModal");

function showResume() {
    resumeModal.classList.add("active");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("resume-open");
    closeResume.focus();
}

function hideResume() {
    resumeModal.classList.remove("active");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("resume-open");
    openResume.focus();
}

openResume.addEventListener("click", showResume);

closeResume.addEventListener("click", hideResume);

// Close when clicking outside the viewer
resumeModal.addEventListener("click", (event) => {
    if (event.target === resumeModal) {
        hideResume();
    }
});

// Close when pressing Escape
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        resumeModal.classList.contains("active")
    ) {
        hideResume();
    }
});