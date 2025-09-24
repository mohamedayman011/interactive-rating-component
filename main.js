let btnSubmit = document.getElementById("btn-submit");
let card = document.querySelector(".card");
let ratingNumber = document.querySelectorAll(".rate li");
let stars = document.querySelector(".stars");
let viewRating = document.getElementById("view-rating");
let notifications = document.querySelector(".notifications");
let flag = false;
const createStars = (num) => {
    stars.innerHTML =
        `<img src="./images/icon-star.svg" alt="star icon" />`.repeat(num);
};

ratingNumber.forEach((ele) => {
    ele.addEventListener("click", (el) => {
        ratingNumber.forEach((ele) => {
            ele.classList.remove("active");
        });
        el.target.classList.add("active");
        createStars(+el.target.textContent);
        viewRating.textContent = el.target.textContent;
        flag = true;
    });
});

btnSubmit.addEventListener("click", () => {
    if (flag) {
        card.style.transform = "rotateY(180deg)";
    } else {
        notifications.classList.add("active");
        setTimeout(() => {
            notifications.classList.remove("active");
        }, 3000);
    }
});
