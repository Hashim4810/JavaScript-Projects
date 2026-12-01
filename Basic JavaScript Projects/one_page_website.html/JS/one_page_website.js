// ===============================================================
// LIGHTBOX (MODAL IMAGE GALLERY)
// ===============================================================
// When you click any picture in the Gallery section, it opens
// large in the middle of a dark screen. You can move between
// pictures with arrows and close it with the X.

// ---------------------------------------------------------------
// 1. FIND THE GALLERY PICTURES
// ---------------------------------------------------------------
// Select every <img> inside the section with id="pictures".
// This gives us an array-like list of the pictures.
const galleryImages = document.querySelectorAll("#pictures img");

// Remembers which picture is open (0 = the first one)
let currentIndex = 0;

// ---------------------------------------------------------------
// 2. ADD THE LIGHTBOX STYLES
// ---------------------------------------------------------------
// The page has no CSS file, so we create a <style> element here
// and add it to the <head>.
const lightboxStyles = document.createElement("style");
lightboxStyles.textContent = `
    /* Small gallery pictures: same size, pointer cursor on hover */
    #pictures img {
        width: 220px;
        height: 150px;
        object-fit: cover;
        margin: 5px;
        cursor: pointer;
        transition: opacity 0.2s;
    }
    #pictures img:hover {
        opacity: 0.7;
    }

    /* The dark background that covers the whole page (hidden at first) */
    .lightbox {
        display: none;
        position: fixed;
        z-index: 1000;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.9);
        align-items: center;
        justify-content: center;
        flex-direction: column;
    }

    /* The large picture */
    .lightbox-image {
        max-width: 85%;
        max-height: 75vh;
        border-radius: 6px;
    }

    /* Caption and picture counter under the big picture */
    .lightbox-caption {
        color: white;
        font-family: Arial, sans-serif;
        margin-top: 15px;
        text-align: center;
    }

    /* Close button (X) and the previous / next arrows */
    .lightbox-close,
    .lightbox-prev,
    .lightbox-next {
        position: absolute;
        color: white;
        font-size: 40px;
        font-weight: bold;
        cursor: pointer;
        user-select: none;
        padding: 10px 18px;
    }
    .lightbox-close { top: 15px; right: 25px; }
    .lightbox-prev { left: 15px; top: 50%; transform: translateY(-50%); }
    .lightbox-next { right: 15px; top: 50%; transform: translateY(-50%); }
    .lightbox-close:hover,
    .lightbox-prev:hover,
    .lightbox-next:hover {
        color: #bbb;
    }
`;
document.head.appendChild(lightboxStyles);

// ---------------------------------------------------------------
// 3. BUILD THE LIGHTBOX HTML
// ---------------------------------------------------------------
// Create the lightbox elements with JavaScript and add them to
// the end of the <body>.
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
    <span class="lightbox-close" title="Close">&times;</span>
    <span class="lightbox-prev" title="Previous">&#10094;</span>
    <img class="lightbox-image" src="" alt="">
    <span class="lightbox-next" title="Next">&#10095;</span>
    <p class="lightbox-caption"></p>
`;
document.body.appendChild(lightbox);

// Save the parts we will change, so we don't have to search for them each time
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");

// ---------------------------------------------------------------
// 4. FUNCTIONS
// ---------------------------------------------------------------

// Shows the picture at position "index" inside the lightbox
function showImage(index) {
    // Wrap around: past the last picture goes to the first, and
    // before the first picture goes to the last
    if (index >= galleryImages.length) {
        index = 0;
    }
    if (index < 0) {
        index = galleryImages.length - 1;
    }
    currentIndex = index;

    const picture = galleryImages[currentIndex];
    lightboxImage.src = picture.src;
    lightboxImage.alt = picture.alt;
    // Use the picture's alt text as the caption, plus a counter like "2 / 4"
    lightboxCaption.textContent =
        picture.alt + "  (" + (currentIndex + 1) + " / " + galleryImages.length + ")";
}

// Opens the lightbox on the clicked picture
function openLightbox(index) {
    showImage(index);
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden"; // stop the page scrolling behind it
}

// Closes the lightbox
function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = ""; // allow scrolling again
}

// ---------------------------------------------------------------
// 5. EVENT LISTENERS (what happens when you click or press keys)
// ---------------------------------------------------------------

// Clicking a gallery picture opens it in the lightbox.
// forEach loops through every picture; "index" is its position.
galleryImages.forEach(function (picture, index) {
    picture.addEventListener("click", function () {
        openLightbox(index);
    });
});

// Buttons inside the lightbox
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", function () {
    showImage(currentIndex - 1);
});
lightbox.querySelector(".lightbox-next").addEventListener("click", function () {
    showImage(currentIndex + 1);
});

// Clicking the dark background (not the picture) also closes it
lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard: Esc closes, left and right arrows change pictures.
// These only work while the lightbox is open.
document.addEventListener("keydown", function (event) {
    if (lightbox.style.display !== "flex") {
        return;
    }
    if (event.key === "Escape") {
        closeLightbox();
    } else if (event.key === "ArrowLeft") {
        showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
        showImage(currentIndex + 1);
    }
});