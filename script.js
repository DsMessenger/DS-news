let links = document.querySelectorAll('.scroll');
let categorybtn = document.querySelector('.category-menu-icon')
let categories = document.querySelectorAll(".categories-list")
let targetID;

links.forEach(function (element) {
    element.addEventListener('click', function (event) {
        event.preventDefault();
        targetID = element.getAttribute('href');
        
        document.querySelector(targetID).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    })
})

$(document).ready(function () { 
    $('.slider, .trending-slider').bxSlider({
    infiniteLoop: false,
    hideControlOnEnd: true,
    responsive: true,
    adaptiveHeight: true
  });
});