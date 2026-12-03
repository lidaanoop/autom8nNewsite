/*!
* Start Bootstrap - Modern Business v5.0.5 (https://startbootstrap.com/template-overviews/modern-business)
* Copyright 2013-2021 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-modern-business/blob/master/LICENSE)
*/
// This file is intentionally blank
//Get the button:
mybutton = document.getElementById("mybtn");


// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};
console.log("helll0")

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}


// Hero control-panel carousel (vanilla JS, no framework dependency)
(function () {
  var root = document.querySelector('.hero-slider');
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll('.hs-slide'));
  var dots = Array.prototype.slice.call(root.querySelectorAll('.hs-dot'));
  var interval = parseInt(root.getAttribute('data-autoplay'), 10) || 0;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var index = 0;
  var timer = null;

  if (!slides.length) return;

  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    dots.forEach(function (dot, i) {
      var active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function start() {
    if (!interval || reduceMotion) return;
    stop();
    timer = setInterval(function () { show(index + 1); }, interval);
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      show(i);
      start();
    });
  });

  // Pause while hovered or focused so the panel can be read
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stop(); } else { start(); }
  });

  start();
})();






// function scrollToTop () {
//   if ($('.scroll-top').length) {
//
//     //Check to see if the window is top if not then display button
//     $(window).on('scroll', function (){
//       if ($(this).scrollTop() > 200) {
//         $('.scroll-top').fadeIn();
//       } else {
//         $('.scroll-top').fadeOut();
//       }
//     });
//
//     //Click event to scroll to top
//     $('.scroll-top').on('click', function() {
//       $('html, body').animate({scrollTop : 0},1500);
//       return false;
//     });
//   }
// }
