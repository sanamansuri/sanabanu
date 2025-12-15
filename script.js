

// NAVBAR ACTIVE LINK 
const navLinks = document.querySelectorAll("nav ul li a");

function setActiveLink() {
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    const linkHref = link.getAttribute("href");

    if (linkHref.includes(currentPage) || (currentPage === "" && linkHref === "#home")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}
setActiveLink();

// MOBILE MENU 
const checkbox = document.getElementById("check");
const menuLinks = document.querySelectorAll("nav ul li a");

menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (checkbox.checked) {
      checkbox.checked = false; 
    }
  });
});

// SMOOTH SCROLLING 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId !== "#") {
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// CONTACT FORM 
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value.trim();
    const message = this.querySelector("textarea").value.trim();

    if (name === "" || message === "") {
      alert("Please fill out all fields!");
      return;
    }

    alert(`Thank you, ${name}! Your message has been received.`);
    this.reset();
  });
}


//  PAGE OVERLAP TRANSITION EFFECT 
const transition = document.querySelector(".page-transition");

if (transition) {
  window.addEventListener("load", () => {
    transition.classList.remove("active");
  });

  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");

    if (
      href.startsWith("http") || 
      href.startsWith("mailto:") || 
      href.startsWith("tel:") || 
      href === "#"
    ) return;

    link.addEventListener("click", e => {
      if (href.includes("#") && link.href.includes(window.location.pathname)) return;

      e.preventDefault();
      transition.classList.add("active");

      setTimeout(() => {
        window.location.href = href;
      }, 600); 
    });
  });
}

//DARK/LIGHT MODE
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle?.querySelector("i");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  if (themeIcon) themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeIcon?.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon?.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

// About Project Toggle
document.querySelectorAll('.about-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const details = button.nextElementSibling;
    details.classList.toggle('active');
    button.textContent = details.classList.contains('active')
      ? 'Hide Details'
      : 'About Project';
  });
});

//contact me button
document.getElementById('contact_btn').addEventListener('click', function () {
    alert("Thank you for contacting! I will get back to you soon.");
  });