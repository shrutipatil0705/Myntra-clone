
let bagItems = JSON.parse(localStorage.getItem("bagItems")) || [];

const buttons = document.querySelectorAll(".Bag-btn");
const bagCountElement = document.getElementById("bag-count");

bagCountElement.innerText = bagItems.length;

buttons.forEach(button => {

    button.addEventListener("click", function(){

        let product = this.parentElement;

        let item = {
            name: product.querySelector("h3").innerText,
            price: product.querySelector(".price").innerText,
            image: product.querySelector("img").src
        };

        bagItems.push(item);

        localStorage.setItem("bagItems", JSON.stringify(bagItems));

        bagCountElement.innerText = bagItems.length;

        this.innerText = "Added";
        this.disabled = true;
    });

});