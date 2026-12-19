const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            feedback.textContent = "يرجى ملء جميع الحقول المطلوبة.";
            feedback.style.color = "#b91c1c";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            feedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
            feedback.style.color = "#b91c1c";
            return;
        }

        feedback.textContent = "تم استلام رسالتك بنجاح، سنتواصل معك قريباً.";
        feedback.style.color = "#15803d";
        contactForm.reset();
    });
}
