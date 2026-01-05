// Mobile menu
$("#menu-btn").click(function () {
  $("#nav-links").slideToggle();
});

// Image slider
let index = 0;
setInterval(() => {
  $(".slide").removeClass("active");
  index = (index + 1) % $(".slide").length;
  $(".slide").eq(index).addClass("active");
}, 3000);