// ===============================
// ELEMENTS
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

const openResume = document.getElementById("openResume");
const closeResume = document.getElementById("closeResume");
const resumeModal = document.getElementById("resumeModal");


// ===============================
// MOBILE MENU
// ===============================

function setMenu(isOpen) {
    navLinks.classList.toggle("active", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
}

menuBtn.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("active"));
});

// Close the menu after clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});


// ===============================
// RESUME VIEWER MODAL
// ===============================

function setResume(isOpen) {
    resumeModal.classList.toggle("active", isOpen);
    resumeModal.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("resume-open", isOpen);

    // Move keyboard focus into the viewer, or back to the button
    (isOpen ? closeResume : openResume).focus();
}

openResume.addEventListener("click", () => setResume(true));
closeResume.addEventListener("click", () => setResume(false));

// Close when clicking outside the viewer
resumeModal.addEventListener("click", (event) => {
    if (event.target === resumeModal) {
        setResume(false);
    }
});

// Close when pressing Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && resumeModal.classList.contains("active")) {
        setResume(false);
    }
});


// ===============================
// EXPERIENCE TIMELINE BUG
// ===============================

const timeline = document.querySelector(".experience-container");

if (timeline) {
    const bug = document.createElement("button");
    bug.type = "button";
    bug.className = "timeline-bug";
    bug.setAttribute("aria-label", "Patch the bug");
    bug.innerHTML = `
        <svg viewBox="0 0 32 32" aria-hidden="true">
            <g class="bug-legs">
                <path d="M10 14 L3 10 M10 19 L2 19 M10 23 L4 28"/>
                <path d="M22 14 L29 10 M22 19 L30 19 M22 23 L28 28"/>
            </g>
            <path class="bug-antennae" d="M13 7 L9 2 M19 7 L23 2"/>
            <circle cx="16" cy="9" r="4"/>
            <ellipse cx="16" cy="20" rx="7" ry="9"/>
            <path class="bug-stripe" d="M16 12 V29"/>
        </svg>`;
    timeline.appendChild(bug);

    let lastY = 0;
    let stopTimer;

    // Move the bug to match how far the timeline has been scrolled
    function moveBug() {
        const box = timeline.getBoundingClientRect();
        const progress = Math.min(Math.max((window.innerHeight / 2 - box.top) / box.height, 0), 1);
        const y = progress * (box.height - bug.offsetHeight);

        if (Math.abs(y - lastY) > 0.5) {
            // Turn to face the direction of travel
            bug.classList.toggle("down", y > lastY);
            bug.classList.add("walking");
            clearTimeout(stopTimer);
            stopTimer = setTimeout(() => bug.classList.remove("walking"), 350);
        }

        bug.style.transform = `translateY(${y}px)`;
        lastY = y;
    }

    // Click to patch it; a new bug appears shortly after
    bug.addEventListener("click", () => {
        bug.classList.add("patched");
        setTimeout(() => bug.classList.remove("patched"), 1800);
    });

    window.addEventListener("scroll", moveBug, { passive: true });
    window.addEventListener("resize", moveBug);
    moveBug();
}
