//  heart section
var heart = document.querySelectorAll(".heart");
let liked = false;

heart.forEach(heart => {
    heart.addEventListener("click", function () {
        liked = !liked
        if (liked) {
            heart.innerHTML = "&#10084";
            heart.style.color = "red"
        }
        else {
            heart.innerHTML = "&#9825";
            heart.style.color = "black"
        }
    })
})