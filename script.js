// Variables & Arrays
var photos = [];
var fileNames = [];
var imageList = [];
var image;
var openList = "<li class='photo'>";
var closeList = "</li>";

var captions = [
  "Jasper 1", "Jasper 2", "Petunio 1", "Petunio 2", "Charles 1", "Charles 2",
  "Uncle Tom 1", "Uncle tom 2", "Rex 1", "rex 2", "shadow 1", "shadow 2",
  "tora 1", "tora 2", "manchas 1", "manchas 2", "Mr rabbit 1", "Mr rabbit 2"
];

var hoverDescriptions = [
  "High-energy and joyful. A total social butterfly who loves outdoor playtime, running on the grass, and showing off a happy, tongue-out smile.",
  "Attentive and loyal. With elegant, upright ears, this slender tan pup loves finding a sunny spot on the floor to lounge and keeping a close eye on their favorite human.",
  "Quiet lazy afternoon resting by the window",
  "Energetic dog exploring the backyard greens",
  "Sweet-natured and gentle. This adorable scruffy pup looks ready for a cozy walk or a movie night on the couch",
  "Loves taking long naps on fluffy rugs",
  "Enjoys chasing laser pointers around rooms",
  "Perfect family companion for small children",
  "Regal and soulful. This majestic dog has a calm, dignified presence and thrives on deep, affectionate bonds with family.",
  "Enthusiastic and athletic. This striking brindle pup loves going on long walks with a sturdy harness, always ready for the next big outdoor adventure.",
  "Sporting bright eyes and beautiful pointy ears, this dog is eager to learn new tricks, please their handler, and play fetch all day.",
  "Extremely intelligent and quick at training",
  "A small bundle of pure joy and energy",
  "Quiet companion that loves listening to music",
  "Beautiful markings with a very shiny coat",
  "LOVES belly rubs and playing with plushies",
  "Enjoys chewing fresh organic crunchy carrots",
  "Very active jumper that loves exploring spaces"
];


for (var i = 0; i < 18; i++) {
  fileNames.push("adopt" + (i + 1));
  photos.push("<img src='images/" + fileNames[i] + ".jpg' alt='" + captions[i] + "'>");

  var captionHtml = "<div class='caption'>" + captions[i] + "</div>";
  var overlayHtml = "<div class='overlay-desc'>" + hoverDescriptions[i] + "</div>";

  image = openList + "<div class='img-container' data-index='" + i + "'>" + photos[i] + overlayHtml + "</div>" + captionHtml + closeList;
  imageList.push(image);
}


document.getElementById("album").innerHTML = imageList.join("");


var infoBox = document.getElementById("infoBox");
var infoHeading = document.getElementById("infoHeading");
var infoText = document.getElementById("infoText");
var closeBtn = document.getElementById("closeBtn");


var imgContainers = document.querySelectorAll(".img-container");
imgContainers.forEach(function(container) {
  container.addEventListener("click", function() {
    var index = this.getAttribute("data-index");
    infoHeading.innerHTML = captions[index];
    infoText.innerHTML = hoverDescriptions[index];
    infoBox.style.visibility = "visible";
  });
});


closeBtn.addEventListener("click", function(event) {
  event.preventDefault();
  infoBox.style.visibility = "hidden";
});





//Demo//

$(document).ready(function(){

    /* Open lightbox on button click */
    $('.lightbox-toggle img').click(function(){
        $('.backdrop').animate({'opacity':'.50'}, 300, 'linear').css('display', 'block');
        $('.box').fadeIn();

        //Check if lightbox has an image
        if ($('.box').contents('img')) {
            $('.box').contents().remove('img'); //If true, clear image
        }

        //Get text content in attribute
        var $altvalue = $(this).attr('alt'); //or var altvalue = $(this).attr('alt');

        if ($altvalue=="Jasper 1") {
            var img = $('#photo:nth-child(1) img').clone(); //Duplicate DOM element
            $('.box').append(img); //Insert duplicated element in another element
        }
    });

    /* Click to close lightbox */
    $('.close, .backdrop').click(function(){
        $('.backdrop').animate({'opacity':'0'}, 300, 'linear', function(){
            $('.backdrop').css('display', 'none');
        });
        $('.box').fadeOut();
    });

});