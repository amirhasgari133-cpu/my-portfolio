
document.addEventListener("DOMContentLoaded", function () {

  // قابلیت اول: تغییر تم سایت
  const themeBtn = document.querySelector("#themeBtn");

  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      themeBtn.innerHTML = "🌙 تم تاریک";
    } else {
      themeBtn.innerHTML = "☀️ تم روشن";
    }
  });


  // قابلیت دوم: خوشامدگویی
  const welcome = document.querySelector(".welcome");

  welcome.addEventListener("click", function () {
    let username = prompt("اسمت چیه؟");

    if (username != null && username.trim() !== "") {
      alert("سلام " + username + " عزیز! خوش اومدی ❤️");
      welcome.innerHTML = "خوش اومدی " + username + " 👋";
    } else {
      alert("لطفاً یک اسم وارد کن!");
    }
  });


  // قابلیت سوم: فیلتر پروژه ها
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");

  for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function () {

      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
      }

      this.classList.add("active");

      let category = this.getAttribute("data-filter");

      for (let j = 0; j < projects.length; j++) {

        if (category === "all" ||
            projects[j].getAttribute("data-category") === category) {
          projects[j].style.display = "block";
        } else {
          projects[j].style.display = "none";
        }

      }
    });
  }


  // قابلیت چهارم: بررسی فرم تماس
  const contactForm = document.querySelector("#contactForm");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let message = document.querySelector("#message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("لطفاً تمام قسمت ها را پر کنید!");
    } else if (!email.includes("@") || !email.includes(".")) {
      alert("ایمیل وارد شده معتبر نیست!");
    } else {
      document.querySelector("#formResult").innerHTML =
        "اطلاعات با موفقیت بررسی شد. ممنون از پیامت ❤️";

      contactForm.reset();
    }
  });

});

// ==============================
// PROFESSIONAL TYPING EFFECT
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    const typingText = document.getElementById("typingText");

    if (!typingText) return;

    const words = [
        "علاقه‌مند به طراحی سایت",
        "برنامه‌نویس آینده",
        "عاشق دنیای تکنولوژی"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 45 : 100;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1800;
        }

        else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

});
