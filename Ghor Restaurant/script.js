/* =========================
   MENU DATA
========================= */

const menuItems = [

    {
        name: "Chk Tikka Chest",
        price: 500,
        category: "chicken",
        image:
            "https://assets.indolj.io/upload/1734422491-chicken%20tikka%20chest.webp",
        description: "Juicy grilled chicken tikka chest."
    },

    {
        name: "Chk Tikka Malai",
        price: 550,
        category: "chicken",
        image:
            "https://untoldrecipesbynosheen.com/wp-content/uploads/2024/05/malai-chicken-tikka-featured-500x500.jpg",
        description: "Creamy and tender chicken malai tikka."
    },

    {
        name: "Chk Tikka Malai Green",
        price: 550,
        category: "chicken",
        image:
           "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTIYbIie3kc_eawqIBFYfLUNLE3tY7bO_RxturhuCenRbJaVGABAosCHY&s=10",
        description: "Green herb marinated chicken tikka."
    },

    {
        name: "Chk Tikka Leg",
        price: 450,
        category: "chicken",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4v-PWgjQIT-CyR9lRunUCYEvDDzXHtSBAdRjIAL5yDudbFSZJFREIw8Au&s=10",
        description: "Tender and flavorful grilled chicken leg."
    },

    {
        name: "Chk Tikka Bihari",
        price: 500,
        category: "chicken",
        image:
            "bihari tikka.jpg",
        description: "Traditional Bihari style chicken tikka."
    },

    {
        name: "Beef Bihari Boti",
        price: 500,
        category: "beef",
        image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=85",
        description: "Tender beef boti with Bihari spices."
    },

    {
        name: "Chk Bihari Boti",
        price: 450,
        category: "chicken",
        image:
            "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=700&q=85",
        description: "Spicy and juicy chicken Bihari boti."
    },

    {
        name: "Chk Malai Boti",
        price: 500,
        category: "chicken",
        image:
            "malai boti.webp",
        description: "Soft chicken boti in creamy marinade."
    },

    {
        name: "Chandan Kabab",
        price: 500,
        category: "kabab",
        image:
            "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85",
        description: "Specially seasoned and grilled Chandan kabab."
    },

    {
        name: "Turkish Kabab",
        price: 600,
        category: "kabab",
        image:
            "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=85",
        description: "Delicious Turkish-style grilled kabab."
    },

    {
        name: "Beef Seekh Kabab",
        price: 450,
        category: "beef",
        image:
            "https://www.chilitochoc.com/wp-content/uploads/2019/02/BakedSeekhKabab2.jpg",
        description: "Classic juicy beef seekh kabab."
    },

    {
        name: "Beef Gola Kabab",
        price: 450,
        category: "beef",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoBQY3WyU_AhJFxZB0_JxkRJ5Jm7eF7gd2IqWE9lJ5AlG8P_pf-T-5c9zQ&s=10",
        description: "Soft and flavorful beef gola kabab."
    },

    {
        name: "Beef Dhaga Kabab",
        price: 450,
        category: "beef",
        image:
            "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=700&q=85",
        description: "Special beef Dhaga kabab grilled to perfection."
    },

    {
        name: "Beef Dhaga Kabab Fry",
        price: 550,
        category: "beef",
        image:
            "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=700&q=85",
        description: "Crispy and flavorful fried Dhaga kabab."
    },

    {
        name: "Chk Reshmi Kabab",
        price: 450,
        category: "kabab",
        image:
            "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85",
        description: "Soft, tender and delicious chicken Reshmi kabab."
    }

];


/* =========================
   MENU ELEMENT
========================= */

const menuGrid = document.getElementById("menuGrid");


/* =========================
   DISPLAY MENU
========================= */

function displayMenu(category = "all") {

    const filteredItems =
        category === "all"
            ? menuItems
            : menuItems.filter(item => item.category === category);


    menuGrid.innerHTML = "";


    filteredItems.forEach(item => {

        const card = document.createElement("div");

        card.className = "food-card";


        card.innerHTML = `

            <div class="food-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                >

                <span class="food-tag">
                    ${item.category === "chicken"
                        ? "Chicken"
                        : item.category === "beef"
                            ? "Beef"
                            : "Kabab"}
                </span>

            </div>


            <div class="food-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ${item.description}
                </p>


                <div class="food-bottom">

                    <div class="price">
                        Rs. ${item.price}
                        <small>/ plate</small>
                    </div>

                    <button
                        class="order-btn"
                        title="Order ${item.name}"
                        onclick="orderItem('${item.name}')"
                    >
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

            </div>

        `;


        menuGrid.appendChild(card);

    });

}


/* =========================
   FILTER BUTTONS
========================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category =
            button.getAttribute("data-filter");

        displayMenu(category);

    });

});


/* =========================
   ORDER BUTTON
========================= */

function orderItem(itemName) {

    alert(
        `You selected ${itemName}.\n\n`
        + `Please visit Ghor Restaurant to place your order.`
    );

}


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.querySelector(".nav-links");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-active");


    const icon =
        menuToggle.querySelector("i");


    if (navLinks.classList.contains("mobile-active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Close mobile menu after clicking */

document.querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-active");

            const icon =
                menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });


/* =========================
   BACK TO TOP
========================= */

const backTop =
    document.getElementById("backTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   INITIAL LOAD
========================= */

displayMenu();