// =============================
// Loading Screen
// =============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);

        }, 800);
    }

});


// =============================
// Ripple Effect
// =============================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left =
            e.clientX - this.getBoundingClientRect().left - diameter / 2 + "px";

        circle.style.top =
            e.clientY - this.getBoundingClientRect().top - diameter / 2 + "px";

        circle.classList.add("ripple");

        const ripple = this.getElementsByClassName("ripple")[0];

        if (ripple) {
            ripple.remove();
        }

        this.appendChild(circle);

    });

});


// =============================
// Count Animation
// =============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {

            counter.innerText = `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 15);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});


// =============================
// Table Search
// =============================

const searchInput = document.getElementById("searchEmployee");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const filter = this.value.toUpperCase();

        const rows = document.querySelectorAll("tbody tr");

        rows.forEach(row => {

            let text = row.innerText.toUpperCase();

            row.style.display = text.indexOf(filter) > -1 ? "" : "none";

        });

    });

}


// =============================
// Confirm Delete
// =============================

document.querySelectorAll(".delete-btn").forEach(btn => {

    btn.addEventListener("click", function (e) {

        if (!confirm("Are you sure you want to delete this employee?")) {

            e.preventDefault();

        }

    });

});


// =============================
// Card Hover Animation
// =============================

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


// =============================
// Navbar Shadow on Scroll
// =============================

window.addEventListener("scroll", function () {

    const nav = document.querySelector(".navbar");

    if (!nav) return;

    if (window.scrollY > 30) {

        nav.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";

    } else {

        nav.style.boxShadow = "none";

    }

});