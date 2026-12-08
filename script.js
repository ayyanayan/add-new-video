let container = document.getElementsByClassName("container")
function createCard() {
    let videoParent = document.getElementsByClassName("video-parent");
    let video = document.getElementsByClassName("video");
    let thumbnail = document.getElementsByClassName("thumbnail");
    let thumbnailIimage = document.getElementsByClassName("thumbnail-image");
    let textParent = document.getElementsByClassName("text-parent");
    let bigText = document.getElementsByClassName("big-text-side");
    let smallText = document.getElementsByClassName("small-text-side");
    let ul = document.getElementsByTagName("ul");
    let channel = document.getElementsByClassName("channel");
    let views = document.getElementById("views");
    let months = document.getElementById("months");


    return videoParent[0].outerHTML
};

let button = document.getElementById("Addnew")
let views = document.getElementById("views");
let randomviews = Math.floor(Math.random() * 1000)
views.innerText = randomviews + "k"

let months = document.getElementById("months");
let randomMonths = Math.floor(Math.random() * 15)
if (randomMonths === 0) {
    months.innerText = "Just Now"
}
else if (randomMonths >= 13) {
    months.innerText = randomMonths + " hours ago"
}

else {
    months.innerText = randomMonths + " months ago"
}



button.addEventListener("click", function showCard() {
    container[0].insertAdjacentHTML("afterbegin", createCard());
    let views = document.getElementById("views");
    let randomviews = Math.floor(Math.random() * 1000)
    views.innerText = randomviews + "k"
    let months = document.getElementById("months");
    let randomMonths = Math.floor(Math.random() * 14)
    if (randomMonths === 0) {
        months.innerText = "Just Now"
    }

    else if (randomMonths >= 13) {
        months.innerText = randomMonths + " hours ago"
    }

    else {
        months.innerText = randomMonths + " months ago"
    }

});
