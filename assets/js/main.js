/* MILKY WAY MAHA-E-SEVA KENDRA — Main JS */
(function ($) {
  "use strict";

  $(function () {
    // Active nav link based on current page
    var path = window.location.pathname.split("/").pop() || "index.html";
    $(".main-navbar .nav-link").each(function () {
      var href = $(this).attr("href");
      if (href === path || (path === "" && href === "index.html")) {
        $(this).addClass("active");
      }
    });

    // Close mobile menu after click
    $(".navbar-nav .nav-link, .navbar-nav .btn-cta").on("click", function () {
      var $collapse = $(".navbar-collapse");
      if ($collapse.hasClass("show")) {
        $collapse.collapse("hide");
      }
    });

    // Back to top
    var $topBtn = $("#backToTop");
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 320) {
        $topBtn.addClass("show");
      } else {
        $topBtn.removeClass("show");
      }
    });

    $topBtn.on("click", function (e) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: 0 }, 450);
    });

    // Contact form → WhatsApp prefilled message
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      var name = $.trim($("#fullName").val());
      var mobile = $.trim($("#mobileNumber").val());
      var email = $.trim($("#emailAddress").val());
      var service = $.trim($("#serviceRequired").val());
      var message = $.trim($("#messageText").val());

      if (!name || !mobile || !service || !message) {
        alert("कृपया सर्व आवश्यक माहिती भरा. / Please fill all required fields.");
        return;
      }

      var text =
        "नमस्कार, Milky Way Maha-E-Seva Kendra,\n\n" +
        "नाव / Name: " + name + "\n" +
        "मोबाईल / Mobile: " + mobile + "\n" +
        "ईमेल / Email: " + (email || "-") + "\n" +
        "सेवा / Service: " + service + "\n" +
        "संदेश / Message: " + message;

      var url = "https://wa.me/918830412226?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
    });
  });
})(jQuery);
