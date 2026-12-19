// Destination information
const destinations = [
{
name: "Raigad Fort",
folder: "raigad",
tag: "Historical Fort",
category:"Forts",
description: "Explore the magnificent capital of Chhatrapati Shivaji Maharaj."
},
{
name: "Mahabaleshwar",
folder: "mahabaleshwar",
tag: "Hill Station",
category:"Hill-stations",
description: "Experience beautiful valleys, mountains and refreshing landscapes."
},
{
name: "Lonavala",
folder: "lonavala",
tag: "Nature & Mountains",
category:"hill-stations",
description: "Discover scenic hills, waterfalls and lush green surroundings."
},
{
name: "Ajanta Caves",
folder: "ajanta",
tag: "UNESCO Heritage",
category:"heritage",
description: "Explore ancient Buddhist caves and magnificent rock-cut architecture."
},
{
name: "Ganpatipule",
folder: "ganpatipule",
tag: "Beach Destination",
category:"beaches",
description: "Enjoy beautiful beaches and the peaceful Konkan coastline."
},
{
name: "Matheran",
folder: "matheran",
tag: "Hill Station",
category:"Hill-stations",
description: "Discover beautiful viewpoints and peaceful mountain scenery."
}
];

// Select destination container
const container = document.getElementById("destination-container");
// Generate correct image paths
function getImagePath(folder, imageNumber = 1) {
    const filename = folder === "ganpatipule"
        ? `${folder}(${imageNumber}).jpg`
        : `${folder} (${imageNumber}).jpg`;

    return `images/${folder}/${filename}`;
}
// Generate destination cards
destinations.forEach(destination => {

const card = document.createElement("div");

card.className = "destination-card";

card.innerHTML = `
    <div class="destination-image">
        <img 
            src="${getImagePath(destination.folder)}"
            alt="${destination.name}"
            loading="lazy"
        >
    </div>

    <div class="destination-info">

        <span class="destination-tag">${destination.tag}</span>

        <h3>${destination.name}</h3>

        <p>${destination.description}</p>

        <button class="gallery-btn">
            Explore Gallery →
        </button>

    </div>
`;

container.appendChild(card);

});
// Gallery elements
const galleryModal = document.getElementById("gallery-modal");
const galleryTitle = document.getElementById("gallery-title");
const galleryImage = document.getElementById("gallery-image");
const imageCounter = document.getElementById("image-counter");

const closeGallery = document.getElementById("close-gallery");
const prevButton = document.getElementById("prev-image");
const nextButton = document.getElementById("next-image");

// Gallery variables
let currentDestination = null;
let currentImageIndex = 0;

// Display selected photograph
// Display selected photograph
function showImage() {

    const folder = currentDestination.folder;
    const imageNumber = currentImageIndex + 1;

    galleryImage.style.opacity = "0";

    setTimeout(() => {

        galleryImage.src = getImagePath(folder, imageNumber);

        imageCounter.textContent = `${imageNumber} / 5`;

        galleryImage.style.opacity = "1";

    }, 150);

}
function openGallery(destination) {

currentDestination = destination;
currentImageIndex = 0;

galleryTitle.textContent = destination.name;

galleryModal.classList.add("active");

showImage();

}

// Connect gallery buttons to destination cards
document.querySelectorAll(".gallery-btn").forEach((button, index) => {

button.addEventListener("click", () => {

    openGallery(destinations[index]);

});

});

// Next photograph
nextButton.addEventListener("click", () => {

currentImageIndex = (currentImageIndex + 1) % 5;

showImage();

});

// Previous photograph
prevButton.addEventListener("click", () => {

currentImageIndex = (currentImageIndex - 1 + 5) % 5;

showImage();

});

// Close gallery
closeGallery.addEventListener("click", () => {

galleryModal.classList.remove("active");

});
// Close gallery when clicking outside the content
galleryModal.addEventListener("click", (event) => {

    if (event.target === galleryModal) {

        galleryModal.classList.remove("active");

    }

});// Close gallery using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        galleryModal.classList.remove("active");

    }

});// Close gallery using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        galleryModal.classList.remove("active");

    }

});
// Close gallery using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        galleryModal.classList.remove("active");

    }

});
// Selected category
let selectedCategory = "";

// Display filtered destinations
function displayDestinations() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredDestinations = destinations.filter(destination => {

        const matchesSearch =
            destination.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "" ||
            destination.category.toLowerCase() === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    container.innerHTML = "";

    if (filteredDestinations.length === 0) {

        container.innerHTML = `
            <div class="no-results">
                <h3>No destinations found!</h3>
                <p>Try another destination or category.</p>
            </div>
        `;

        return;
    }

    filteredDestinations.forEach(destination => {

        const card = document.createElement("div");

        card.className = "destination-card";

        card.innerHTML = `
            <div class="destination-image">
                <img
    src="${getImagePath(destination.folder)}"
    alt="${destination.name}"
    loading="lazy"
>
            </div>

            <div class="destination-info">
                <span class="destination-tag">${destination.tag}</span>
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <button class="gallery-btn">Explore Gallery →</button>
            </div>
        `;

        container.appendChild(card);

        card.querySelector(".gallery-btn").addEventListener("click", () => {
            openGallery(destination);
        });

    });
}


// Search functionality
const searchInput = document.getElementById("destination-search");

searchInput.addEventListener("input", displayDestinations);


// Category filtering
document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        document.querySelectorAll(".category-card").forEach(card => {
            card.classList.remove("active");
        });

        button.classList.add("active");

        displayDestinations();

        document.getElementById("destinations").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Show all destinations
const showAllButton = document.getElementById("show-all-destinations");

showAllButton.addEventListener("click", () => {

    selectedCategory = "";

    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active");
    });

    searchInput.value = "";

    displayDestinations();

    document.getElementById("destinations").scrollIntoView({
        behavior: "smooth"
    });

});
