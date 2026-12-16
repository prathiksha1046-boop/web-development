$(function () {
  // Theme toggle (remembered in localStorage)
  var saved = localStorage.getItem("theme");
  if (saved) $("html").attr("data-theme", saved);
  $("#theme-btn").on("click", function () {
    var next = $("html").attr("data-theme") === "dark" ? "light" : "dark";
    $("html").attr("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Mobile menu
  $("#menu-btn").on("click", function () {
    var open = $("#site-nav").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open);
  });

  // Animate skill bars when scrolled into view
  function showBars() {
    $(".fill").each(function () {
      var $f = $(this);
      if ($f.data("done")) return;
      if ($f.offset().top < $(window).scrollTop() + $(window).height()) {
        $f.css("width", $f.data("level") + "%").data("done", true);
      }
    });
  }
  showBars();
  $(window).on("scroll", showBars);

  // Contact form validation
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();
    var ok = true;
    $(".err").text("");
    var name = $.trim($("#name").val()), email = $.trim($("#email").val()), msg = $.trim($("#message").val());
    if (name.length < 2) { $("#name-err").text("Enter your name."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $("#email-err").text("Enter a valid email address."); ok = false; }
    if (msg.length < 10) { $("#msg-err").text("Write at least 10 characters."); ok = false; }
    if (ok) { $("#status").text("Thanks, " + name + ". Your message is ready to send."); this.reset(); }
  });
});
