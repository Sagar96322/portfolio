$(function () {
  // mobile menu
  $("#menu").on("click", function () {
    var open = $("nav").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open);
  });
  // highlight the current page in the nav
  var page = location.pathname.split("/").pop() || "index.html";
  $("nav a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("on");
  });
  // fill skill bars when they scroll into view
  function fillBars() {
    var bottom = $(window).scrollTop() + $(window).height();
    $(".fill").each(function () {
      if (!$(this).data("done") && $(this).offset().top < bottom) {
        $(this).css("width", $(this).data("level") + "%").data("done", true);
      }
    });
  }
  $(window).on("scroll resize", fillBars); fillBars();
  // print / save as PDF
  $("#print").on("click", function () { window.print(); });
  // footer year
  $("#yr").text(new Date().getFullYear());
});

// projects filter
$(function () {
  $(".filters button").on("click", function () {
    var tag = $(this).data("tag");
    $(".filters button").removeClass("on").attr("aria-pressed", "false");
    $(this).addClass("on").attr("aria-pressed", "true");
    $(".proj").each(function () {
      var show = tag === "all" || $(this).data("tags").split(" ").indexOf(tag) > -1;
      $(this).toggle(show);
    });
  });
  // contact form (front-end only: validates, then shows a thank-you)
  $("#contact").on("submit", function (e) {
    e.preventDefault();
    var ok = true;
    $(this).find("[data-need]").each(function () {
      var v = $.trim($(this).val()), t = $(this).data("need"), good =
        t === "email" ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) : v.length >= (t === "msg" ? 10 : 2);
      $(this).toggleClass("bad", !good).next(".err").text(good ? "" : $(this).data("msgtext"));
      if (!good) ok = false;
    });
    if (!ok) { $(".bad").first().focus(); return; }
    $("#thanks").text("Thanks, " + $.trim($("#cname").val()) + ". Your message is ready; I'll reply within two days.").slideDown();
    this.reset();
  });
});
