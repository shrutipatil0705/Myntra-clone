let bagItems = JSON.parse(localStorage.getItem("bagItems")) || [];

function displayBag() {

    let container = document.getElementById("bag-items");
    let total = 0;

    container.innerHTML = "";

    bagItems.forEach((item, index) => {

        total += Number(item.price.replace("₹",""));

        container.innerHTML += `
            <div class="bag-item">
                <img src="${item.image}" width="120">
                <h3>${item.name}</h3>
                <p>${item.price}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
            <hr>
        `;
    });

    document.getElementById("total-price").innerText = total;
}

function removeItem(index){

    bagItems.splice(index,1);

    localStorage.setItem("bagItems", JSON.stringify(bagItems));

    displayBag();
}

displayBag();