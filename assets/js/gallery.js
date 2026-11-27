/* Gallery filters + lightbox */
(function ($) {
  "use strict";

  $(function () {
    var $items = $(".gallery-item");
    var $links = $(".gallery-item .thumb, .gallery-preview-link");
    var images = [];

    $links.each(function () {
      var src = $(this).attr("href");
      if (!src) return;
      if (images.some(function (img) { return img.src === src; })) return;
      images.push({
        src: src,
        caption: $(this).data("caption") || ""
      });
    });

    // Filter
    $(".gallery-filters .filter-btn").on("click", function () {
      var filter = $(this).data("filter");
      $(".gallery-filters .filter-btn").removeClass("active");
      $(this).addClass("active");

      if (filter === "all") {
        $items.fadeIn(200);
      } else {
        $items.hide().filter('[data-category="' + filter + '"]').fadeIn(200);
      }
    });

    // Lightbox
    var $lb = $("#mwLightbox");
    if (!$lb.length) return;

    var current = 0;

    function showImage(index) {
      if (!images.length) return;
      current = (index + images.length) % images.length;
      $lb.find("img").attr("src", images[current].src).attr("alt", images[current].caption);
      $lb.find(".lb-caption").text(images[current].caption);
      $lb.addClass("active");
      $("body").css("overflow", "hidden");
    }

    function closeLightbox() {
      $lb.removeClass("active");
      $("body").css("overflow", "");
    }

    $links.on("click", function (e) {
      e.preventDefault();
      var src = $(this).attr("href");
      var index = images.findIndex(function (img) { return img.src === src; });
      showImage(index >= 0 ? index : 0);
    });

    // Also support homepage gallery preview links
    $(".gallery-preview-link").on("click", function (e) {
      e.preventDefault();
      var src = $(this).attr("href");
      var caption = $(this).data("caption") || "";
      // If lightbox exists on page without full gallery list, show single
      if (!images.length) {
        $lb.find("img").attr("src", src).attr("alt", caption);
        $lb.find(".lb-caption").text(caption);
        $lb.addClass("active");
        $("body").css("overflow", "hidden");
        return;
      }
      var index = images.findIndex(function (img) { return img.src === src; });
      showImage(index >= 0 ? index : 0);
    });

    $lb.find(".lb-close").on("click", closeLightbox);
    $lb.find(".lb-prev").on("click", function () { showImage(current - 1); });
    $lb.find(".lb-next").on("click", function () { showImage(current + 1); });

    $lb.on("click", function (e) {
      if (e.target === this) closeLightbox();
    });

    $(document).on("keydown", function (e) {
      if (!$lb.hasClass("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showImage(current - 1);
      if (e.key === "ArrowRight") showImage(current + 1);
    });
  });
})(jQuery);
