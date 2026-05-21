const computers = [
    {
        name: "Gaming PC RTX 4060",
        price: 18000,
        image: "../images/pc1.jpg"
    },

    {
        name: "Office PC",
        price: 9000,
        image: "../images/pc2.jpg"
    },

    {
        name: "Gaming PC RTX 4070",
        price: 25000,
        image: "../images/pc3.jpg"
    },

    {
        name: "Budget PC",
        price: 7000,
        image: "../images/pc4.jpg"
    }
];

/* ===========================
   КАТАЛОГ ТОВАРОВ
=========================== */

const productsContainer =
document.getElementById("products");

function showProducts(items){

    if(!productsContainer) return;

    productsContainer.innerHTML = "";

    items.forEach(computer => {

        const card =
        document.createElement("div");

        card.classList.add("product-card");

       card.innerHTML = `
    <img src="${computer.image}"
    alt="${computer.name}">

    <h3>${computer.name}</h3>

    <p>
        Цена: ${computer.price} лей
    </p>

    <button class="buy-btn"
    data-name="${computer.name}"
    data-price="${computer.price}">
        Купить
    </button>
`;

        productsContainer.appendChild(card);
    });
}

/* Показываем товары */
if(productsContainer){
    showProducts(computers);
}

/* ===========================
   ПОИСК
=========================== */

const searchInput =
document.getElementById("search");

if(searchInput){

    searchInput.addEventListener("input", () => {

        const value =
        searchInput.value.toLowerCase();

        const filtered =
        computers.filter(computer =>
            computer.name
            .toLowerCase()
            .includes(value)
        );

        showProducts(filtered);
    });
}

/* ===========================
   СОРТИРОВКА
=========================== */

const sortSelect =
document.getElementById("sort");

if(sortSelect){

    sortSelect.addEventListener("change", () => {

        let sorted =
        [...computers];

        if(sortSelect.value === "cheap"){

            sorted.sort(
                (a, b) =>
                a.price - b.price
            );
        }

        if(sortSelect.value === "expensive"){

            sorted.sort(
                (a, b) =>
                b.price - a.price
            );
        }

        showProducts(sorted);
    });
}

/* ===========================
   КНОПКА КУПИТЬ
=========================== */

document.addEventListener("click", (event) => {

    if(event.target.classList.contains("buy-btn")){

        const name =
        event.target.dataset.name;

        const price =
        event.target.dataset.price;

        localStorage.setItem(
            "computerName",
            name
        );

        localStorage.setItem(
            "computerPrice",
            price
        );

        window.location.href =
        "./order.html";
    }
});

/* ===========================
   СТРАНИЦА ЗАКАЗА
=========================== */

const selectedComputer =
document.getElementById(
    "selectedComputer"
);

if(selectedComputer){

    const name =
    localStorage.getItem(
        "computerName"
    );

    const price =
    localStorage.getItem(
        "computerPrice"
    );

    if(name && price){

        selectedComputer.textContent =
        `${name} - ${price} лей`;

    }else{

        selectedComputer.textContent =
        "Товар не выбран";
    }
}

const orderForm =
document.getElementById(
    "orderForm"
);

const message =
document.getElementById(
    "message"
);

if(orderForm){

    orderForm.addEventListener(
        "submit",
        (event) => {

        event.preventDefault();

        const name =
        document.getElementById(
            "name"
        ).value.trim();

        const phone =
        document.getElementById(
            "phone"
        ).value.trim();

        const address =
        document.getElementById(
            "address"
        ).value.trim();

        if(
            name === "" ||
            phone === "" ||
            address === ""
        ){

            message.textContent =
            "Заполните все поля";

            message.style.color =
            "red";

            return;
        }

        if(phone.length < 8){

            message.textContent =
            "Номер телефона слишком короткий";

            message.style.color =
            "red";

            return;
        }

        message.textContent =
        "Заказ успешно оформлен!";

        message.style.color =
        "green";

        orderForm.reset();
    });
}