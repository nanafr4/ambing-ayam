
document.addEventListener("DOMContentLoaded", function () {

    const opening = document.getElementById("opening");
    const gallery = document.getElementById("gallery");

    const folderBtn = document.getElementById("folderBtn");
    const folder = document.querySelector(".folder");
    const backBtn = document.getElementById("backBtn");

    const music = document.getElementById("bgMusic");

    const photoGrid = document.getElementById("photoGrid");

    const lightbox = document.getElementById("lightbox");
    const largePhoto = document.getElementById("largePhoto");
    const closePhoto = document.getElementById("closePhoto");
    const prevPhoto = document.getElementById("prevPhoto");
    const nextPhoto = document.getElementById("nextPhoto");
    const photoCounter = document.getElementById("photoCounter");

    const totalPhotos = 35;

    let currentPhoto = 1;
    let isOpen = false;
    let isAnimating = false;


    /* PHOTO CATEGORY */

    function getPhotoType(number) {
        if (number <= 4) return "ratio-43";
        if (number <= 17) return "landscape";
        if (number <= 22) return "portrait";
        return "portrait-34";
    }


    /* CREATE GALLERY */

    for (let i = 1; i <= totalPhotos; i++) {

        const photo = document.createElement("div");
        photo.className = `photo ${getPhotoType(i)}`;

        const img = document.createElement("img");

        img.src = `Memory ${i}.jpeg`;
        img.alt = `Memory ${i}`;
        img.loading = "lazy";

        photo.appendChild(img);

        photo.addEventListener("click", function () {
            openPhoto(i);
        });

        photoGrid.appendChild(photo);
    }


    /* OPEN FOLDER */

    folderBtn.addEventListener("click", function () {

        if (isOpen || isAnimating) return;

        isAnimating = true;
        isOpen = true;

        folder.classList.add("open");

        if (music) {
            music.play().catch(function (error) {
                console.log("Music playback:", error);
            });
        }

        setTimeout(function () {
            opening.classList.add("hidden");
            gallery.classList.remove("hidden");
            isAnimating = false;
        }, 700);

    });


    /* BACK */

    backBtn.addEventListener("click", function () {

        if (isAnimating) return;

        gallery.classList.add("hidden");
        opening.classList.remove("hidden");

        folder.classList.remove("open");

        isOpen = false;

    });


    /* OPEN PHOTO */

    function openPhoto(number) {

        currentPhoto = number;

        largePhoto.src = `Memory ${number}.jpeg`;
        largePhoto.alt = `Memory ${number}`;

        photoCounter.textContent =
            `${number} / ${totalPhotos}`;

        lightbox.classList.remove("hidden");
    }


    /* CLOSE PHOTO */

    function closeLightbox() {
        lightbox.classList.add("hidden");
    }

    closePhoto.addEventListener("click", closeLightbox);


    /* NEXT PHOTO */

    function showNextPhoto() {

        currentPhoto++;

        if (currentPhoto > totalPhotos) {
            currentPhoto = 1;
        }

        openPhoto(currentPhoto);
    }

    nextPhoto.addEventListener("click", showNextPhoto);


    /* PREVIOUS PHOTO */

    function showPrevPhoto() {

        currentPhoto--;

        if (currentPhoto < 1) {
            currentPhoto = totalPhotos;
        }

        openPhoto(currentPhoto);
    }

    prevPhoto.addEventListener("click", showPrevPhoto);


    /* KEYBOARD */

    document.addEventListener("keydown", function (event) {

        if (lightbox.classList.contains("hidden")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") showNextPhoto();
        if (event.key === "ArrowLeft") showPrevPhoto();

    });

});
