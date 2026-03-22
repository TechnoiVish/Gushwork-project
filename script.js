

document.addEventListener("DOMContentLoaded", function () {


  const images = [
    "https://picsum.photos/600/400?1",
    "https://picsum.photos/600/400?2",
    "https://picsum.photos/600/400?3",
    "https://picsum.photos/600/400?4"
  ];

  let index = 0; 

  const mainImage = document.getElementById("mainImage");

  // Function to update displayed image
  function show() {
    if (mainImage) {
      mainImage.src = images[index];
    }
  }

  // Move to next image (loops back to start)
  window.next = function () {
    index = (index + 1) % images.length;
    show();
  };

  // Move to previous image (loops to end if at start)
  window.prev = function () {
    index = (index - 1 + images.length) % images.length;
    show();
  };

  // Set image directly from thumbnail click
  window.setImage = function (i) {
    index = i;
    show();
  };
});



const faqItems = document.querySelectorAll(".faq-item");

// Add click event to each FAQ item
faqItems.forEach(item => {
  item.addEventListener("click", () => {

    // Close all FAQ items
    faqItems.forEach(i => i.classList.remove("active"));

    // Open the clicked FAQ item
    item.classList.toggle("active");
  });
});



// Select slider elements
const appTrack = document.getElementById('appTrack');
const appNext = document.getElementById('appNext');
const appPrev = document.getElementById('appPrev');

let appIndex = 0; // Tracks current slide position

function moveSlider() {


  const card = document.querySelector('.app-slider-card');
  const cardWidth = card.offsetWidth;

  const gap = 24;// Space between cards

 
  const amountToMove = appIndex * (cardWidth + gap);

  appTrack.style.transform = `translateX(-${amountToMove}px)`;
}

appNext.addEventListener('click', () => {

  const visibleCards =
    window.innerWidth <= 600 ? 1 :
    (window.innerWidth <= 1024 ? 2 : 3);

  const totalCards = appTrack.children.length;


  if (appIndex < totalCards - visibleCards) {
    appIndex++;
  } else {
    appIndex = 0; 
  }

  moveSlider();
});


appPrev.addEventListener('click', () => {
  if (appIndex > 0) {
    appIndex--;
    moveSlider();
  }
});

// Recalculate slider position on window resize
window.addEventListener('resize', moveSlider);