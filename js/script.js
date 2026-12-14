$(function () {
  // Mobile navigation
  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").hasClass("open");
    $(".nav-links").toggleClass("open");
    $(this).attr("aria-expanded", String(!isOpen));
    $(this).text(isOpen ? "☰" : "×");
  });
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false").text("☰");
  });

  // Remember light/dark preference on this browser
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") $("body").addClass("dark");
  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("dark");
    localStorage.setItem("portfolio-theme", $("body").hasClass("dark") ? "dark" : "light");
  });

  // Reveal elements as they enter the viewport
  function revealVisible() {
    $(".reveal").each(function () {
      if ($(this).get(0).getBoundingClientRect().top < window.innerHeight - 55) {
        $(this).addClass("visible");
      }
    });
  }
  revealVisible();
  $(window).on("scroll", revealVisible);

  // Typing effect on the home page
  const roles = ["Computer Science Student", "Technology Enthusiast", "Curious Problem Solver"];
  const target = $("#typed-role");
  if (target.length) {
    let roleIndex = 0, charIndex = 0, deleting = false;
    function typeRole() {
      const word = roles[roleIndex];
      target.text(word.substring(0, charIndex));
      if (!deleting && charIndex < word.length) {
        charIndex++; setTimeout(typeRole, 85);
      } else if (!deleting) {
        deleting = true; setTimeout(typeRole, 1250);
      } else if (charIndex > 0) {
        charIndex--; setTimeout(typeRole, 42);
      } else {
        deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 250);
      }
    }
    typeRole();
  }

  // Print resume / save as PDF
  $("#print-resume").on("click", function () { window.print(); });

  // Contact form: prepare an email in the visitor's email application.
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    const name = $("#sender-name").val().trim();
    const email = $("#sender-email").val().trim();
    const message = $("#sender-message").val().trim();
    if (!name || !email || !message) return;
    const subject = encodeURIComponent("Portfolio website message from " + name);
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    $("#form-feedback").text("Opening your email application. Add your email address in contact.html before publishing.");
    // Replace the placeholder below with your real email address.
    window.location.href = "mailto:YOUR_EMAIL@example.com?subject=" + subject + "&body=" + body;
  });

  $(".year").text(new Date().getFullYear());
});
