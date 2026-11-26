/* =========================================
   MUSFIRA WEBSITE - MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

            const icon = menuToggle.querySelector("i");

            if (navMenu.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });


        // Close menu after clicking a link
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =========================================
       CART COUNT
    ========================================= */

    let cartCount =
        Number(localStorage.getItem("musfiraCartCount")) || 0;

    const cartCountElement =
        document.querySelector(".cart-count");


    function updateCartCount() {

        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }

        localStorage.setItem(
            "musfiraCartCount",
            cartCount
        );
    }

    updateCartCount();


    /* =========================================
       ADD TO CART FUNCTION
    ========================================= */

    window.addToCart = function () {

        cartCount++;

        updateCartCount();

        showNotification(
            "Product added to your cart!"
        );

    };


    /* =========================================
       NOTIFICATION
    ========================================= */

    function showNotification(message) {

        // Remove old notification
        const oldNotification =
            document.querySelector(".musfira-notification");

        if (oldNotification) {
            oldNotification.remove();
        }


        const notification =
            document.createElement("div");

        notification.className =
            "musfira-notification";

        notification.innerHTML = `
            <i class="fa-solid fa-check"></i>
            <span>${message}</span>
        `;


        document.body.appendChild(notification);


        // Animation
        setTimeout(function () {
            notification.classList.add("show");
        }, 50);


        // Remove after 3 seconds
        setTimeout(function () {

            notification.classList.remove("show");

            setTimeout(function () {
                notification.remove();
            }, 300);

        }, 3000);

    }


    /* =========================================
       SEARCH BUTTON
    ========================================= */

    const searchButton =
        document.querySelector(".search-btn");

    if (searchButton) {

        searchButton.addEventListener("click", function () {

            const searchTerm =
                prompt("What are you looking for?");

            if (searchTerm && searchTerm.trim() !== "") {

                showNotification(
                    `Searching for "${searchTerm.trim()}"`
                );

            }

        });

    }


    /* =========================================
       WISHLIST BUTTON
    ========================================= */

    const wishlistButton =
        document.querySelector(".wishlist-btn");

    if (wishlistButton) {

        wishlistButton.addEventListener("click", function () {

            const icon =
                wishlistButton.querySelector("i");

            if (!icon) return;


            if (icon.classList.contains("fa-regular")) {

                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");

                wishlistButton.classList.add("wishlist-active");

                showNotification(
                    "Added to your wishlist!"
                );

            } else {

                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");

                wishlistButton.classList.remove("wishlist-active");

                showNotification(
                    "Removed from your wishlist."
                );

            }

        });

    }


    /* =========================================
       CART BUTTON
    ========================================= */

    const cartButton =
        document.querySelector(".cart-btn");

    if (cartButton) {

        cartButton.addEventListener("click", function () {

            if (cartCount > 0) {

                showNotification(
                    `You have ${cartCount} item${cartCount > 1 ? "s" : ""} in your cart.`
                );

            } else {

                showNotification(
                    "Your cart is currently empty."
                );

            }

        });

    }


    /* =========================================
       NEWSLETTER
    ========================================= */

    const newsletterForm =
        document.querySelector(".newsletter-form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const emailInput =
                newsletterForm.querySelector("input");

            const email =
                emailInput.value.trim();


            if (email === "") {

                showNotification(
                    "Please enter your email."
                );

                return;
            }


            showNotification(
                "Thank you for subscribing to Musfira!"
            );

            emailInput.value = "";

        });

    }


    /* =========================================
       HEADER SCROLL EFFECT
    ========================================= */

    const header =
        document.querySelector(".site-header");

    function headerScroll() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        headerScroll
    );

    headerScroll();


    /* =========================================
       CATEGORY CARD ANIMATION
    ========================================= */

    const categoryCards =
        document.querySelectorAll(".category-card");

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "category-visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.15
                }
            );


        categoryCards.forEach(function (card) {
            observer.observe(card);
        });

    }


    /* =========================================
       FOOTER YEAR
    ========================================= */

    const currentYear =
        new Date().getFullYear();

    const footerYear =
        document.querySelector(".footer-year");

    if (footerYear) {
        footerYear.textContent = currentYear;
    }


    /* =========================================
       WELCOME MESSAGE
    ========================================= */

    console.log(
        "✨ Welcome to MUSFIRA — Elegance In Every Thread."
    );

})