$(document).ready(function() {
  $('.owl-carousel.servicez').owlCarousel({
      loop: true,
      autoplay: true,
      smartSpeed: 300,
      dots: true,
      autoplayHoverPause: true,
      margin: 10,
      nav: true,
      navText:["<div class='nav-btn prev-slide'></div>","<div class='nav-btn next-slide'></div>"],
      responsiveClass: true,
      responsive: {
          0: {
              items: 1,
              dots: false,
            },
          420: {
              items: 1,
              dots: false,
            },
          600: {
              items:2,
              dots: false,
            },
          1000: {
              items: 3,
            }
      }
  })
  $('.owl-carousel.eventCrs').owlCarousel({
    loop: true,
    autoplay: true,
    smartSpeed: 300,
    dots: true,
    autoplayHoverPause: true,
    margin: 10,
    nav: true,
    navText:["<div class='nav-btn prev-slide'></div>","<div class='nav-btn next-slide'></div>"],
    responsiveClass: true,
    responsive: {
        0: {
            items: 1,
            dots: false,
          },
        420: {
            items: 1,
            dots: false,
          },
        600: {
            items:2,
            dots: false,
          },
        1000: {
            items: 3,
          }
          ,
        1200: {
            items: 4,
          }
    }
})
})



  // burger menu


function openNav() {
  document.getElementById("mySidenav").style.width = "340px";
  document.getElementById("mySidenav").style.overflow = "visible";
  document.getElementById("mySidenav").style.opacity = "1";
  document.getElementById("mnu-overlay").style.display = "block";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.getElementById("mySidenav").style.overflow = "hidden";
  document.getElementById("mySidenav").style.opacity = "0";
  document.getElementById("mnu-overlay").style.display = "none";
}

// video
$('#playVideo').click(function(){
  document.getElementById('video').play();
  $(".vido-thum").fadeOut();
});
// video events
$('#playVideoevent').click(function(){
  document.getElementById('videoevent').play();
  $(".vido-img").fadeOut();
});

// team slider

$('.slider').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  dots: false,
  centerMode: true,
  variableWidth: true,
  infinite: true,
  focusOnSelect: true,
  cssEase: 'linear',
  touchMove: true,
  prevArrow:'<button class="slick-prev"> < </button>',
  nextArrow:'<button class="slick-next"> > </button>',
  
  //         responsive: [                        
  //             {
  //               breakpoint: 576,
  //               settings: {
  //                 centerMode: false,
  //                 variableWidth: false,
  //               }
  //             },
  //         ]
});


var imgs = $('.slider img');
imgs.each(function(){
  var item = $(this).closest('.item');
  item.css({
    'background-image': 'url(' + $(this).attr('src') + ')', 
    'background-position': 'center',            
    '-webkit-background-size': 'cover',
    'background-size': 'cover', 
  });
  $(this).hide();
});


// get window width
var mwidth = $(window).width();

if(mwidth < 767) {
    // if yes then ...
    $(".has-sub a").click(function(e) {
        // this should prevent the clicking functionality
        e.preventDefault();
    });
}


// For the spin button
$(document).ready(spinButton);
$(window).resize(spinButton);

// This is just for the Spin Button
// Couldn't find a way with CSS! :-/
function spinButton(){
	$('.spinButton').each(function(){
        // Find dimensions of button
		var buttonWidth = $(this).width(),
        buttonHeight = $(this).height(),
        // Get value for gradient size
        gradSize = buttonWidth + 100,
        // Get values to vertically center the gradient
				topOffest = (gradSize / 2) - (buttonHeight * 2);
    // Set the size and position of the gradient
    $(this).children('.gradient').width(gradSize).height(gradSize).css({'top': - topOffest});
	});
}