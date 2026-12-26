/* =========================================
   
   Portfolio JavaScript
  Tejaswi Pennada
   ========================================= */
 
 
/* =========================================
   1. CONTACT FORM (with real email sending
      via Formspree)
   ========================================= */
 
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
 
contactForm.addEventListener("submit", async function (event) {
 
    // Prevent the page from refreshing
    event.preventDefault();
 
    // Get values from the form
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
 
    // Basic validation
    if (name === "" || email === "" || message === "") {
 
        formMessage.textContent =
            "Please fill in all the fields.";
 
        return;
    }
 
    // Simple email validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (!emailPattern.test(email)) {
 
        formMessage.textContent =
            "Please enter a valid email address.";
 
        return;
    }
 
    // Send the form data to Formspree
    try {
 
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });
 
        if (response.ok) {
 
            formMessage.textContent =
                `Thank you, ${name}! Your message has been sent.`;
 
            contactForm.reset();
 
        } else {
 
            formMessage.textContent =
                "Something went wrong. Please try again.";
        }
 
    } catch (error) {
 
        formMessage.textContent =
            "Network error. Please try again later.";
    }
 
});
 
 
/* =========================================
   2. CURRENT YEAR
   ========================================= */
 
const footerParagraphs = document.querySelectorAll("footer p");
 
if (footerParagraphs.length > 0) {
 
    const currentYear = new Date().getFullYear();
 
    footerParagraphs[0].textContent =
        `© ${currentYear} Tejaswi Pennada. All Rights Reserved.`;
}
 
 
/* =========================================
   3. NAVIGATION LINK BEHAVIOR
   ========================================= */
 
const navLinks = document.querySelectorAll(".nav-links a");
 
navLinks.forEach(function (link) {
 
    link.addEventListener("click", function () {
 
        // Remove active state from all links
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });
 
        // Add active state to clicked link
        this.classList.add("active");
 
    });
 
});
 
 
/* =========================================
   4. SCROLL REVEAL EFFECT
   ========================================= */
 
const sections = document.querySelectorAll(".section");
 
const observer = new IntersectionObserver(
    function (entries) {
 
        entries.forEach(function (entry) {
 
            if (entry.isIntersecting) {
 
                entry.target.classList.add("show-section");
 
            }
 
        });
 
    },
    {
        threshold: 0.15
    }
);
 
 
sections.forEach(function (section) {
 
    observer.observe(section);
 
});
 