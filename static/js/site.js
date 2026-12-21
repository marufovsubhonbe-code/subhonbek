(function ($) {
  "use strict";

  $(function () {
    var $nav = $("#nav");
    var $toggle = $(".nav-toggle");

    function setMenu(open) {
      $nav.toggleClass("is-open", open);
      $toggle.attr("aria-expanded", open ? "true" : "false");
      $toggle.attr("aria-label", open ? "Close menu" : "Open menu");
    }

    $toggle.on("click", function () {
      setMenu(!$nav.hasClass("is-open"));
    });

    $nav.on("click", "a", function () {
      setMenu(false);
    });

    $(document).on("keydown", function (event) {
      if (event.key === "Escape") {
        setMenu(false);
      }
    });

    $(window).on("resize", function () {
      if ($(window).width() > 767) {
        setMenu(false);
      }
    });
  });
})(jQuery);
