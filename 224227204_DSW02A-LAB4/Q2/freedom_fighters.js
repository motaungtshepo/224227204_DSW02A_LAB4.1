const images = document.querySelectorAll(".pics img");
const favourites = document.getElementById("favourites");
const actionsList = document.getElementById("actions");
const counterDisplay = document.getElementById("counter");

let selectedCount = 0;
let totalImages = images.length;


const originalOrder = Array.from(images);

updateCounter();

images.forEach((img, index) => {


    img.title = img.alt;

    img.addEventListener("click", function () {

        
        if (img.classList.contains("selected")) return;

        favourites.appendChild(img);

        img.classList.add("selected");
        img.style.border = "3px solid green";

        selectedCount++;

        
        const li = document.createElement("li");
        li.textContent = `Moved ${img.src} to favorites`;
        actionsList.appendChild(li);


        alert(`Image ${index + 1} selected as favorite number ${selectedCount}`);

        
        if (selectedCount === totalImages) {
            alert("All images have been selected!");
        }

        updateCounter();
    });


    img.addEventListener("dblclick", function () {

        if (!img.classList.contains("selected")) return;


        img.classList.remove("selected");
        img.style.border = "";

        selectedCount--;

        const originalIndex = originalOrder.indexOf(img);

        const picsContainer = document.querySelector(".pics");

        if (originalIndex >= picsContainer.children.length) {
            picsContainer.appendChild(img);
        } else {
            picsContainer.insertBefore(img, picsContainer.children[originalIndex]);
        }

        const li = document.createElement("li");
        li.textContent = `Reverted ${img.src} back to the main list`;
        actionsList.appendChild(li);

        updateCounter();
    });
});

function updateCounter() {
    counterDisplay.textContent = `Remaining images: ${totalImages - selectedCount}`;
}