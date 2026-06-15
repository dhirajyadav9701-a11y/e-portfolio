document.addEventListener("DOMContentLoaded", () => {

    //theme toggler

    const themeToggle = document.getElementById("themeToggle");

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "Light Mode";
    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const darkEnabled =
            document.body.classList.contains("dark-mode");

        if (darkEnabled) {
            localStorage.setItem("portfolio-theme", "dark");
            themeToggle.textContent = "Light Mode";
        } else {
            localStorage.setItem("portfolio-theme", "light");
            themeToggle.textContent = "Dark Mode";
        }

    });

    /// counter demonstrating counting fro js functionality

    const counterValue =
        document.getElementById("counterValue");

    const increaseBtn =
        document.getElementById("increaseBtn");

    const decreaseBtn =
        document.getElementById("decreaseBtn");

    let count = 0;

    const updateCounter = () => {
        counterValue.textContent = count;

        if (count > 0) {
            counterValue.style.color = "#198754";
        }
        else if (count < 0) {
            counterValue.style.color = "#dc3545";
        }
        else {
            counterValue.style.color = "#0d6efd";
        }
    };

    increaseBtn.addEventListener("click", () => {
        console.log("clicked");
        count++;
        updateCounter();
    });

    decreaseBtn.addEventListener("click", () => {
        count--;
        updateCounter();
    });

    // character counting 

    const messageBox =
        document.getElementById("messageBox");

    const charCount =
        document.getElementById("charCount");

    messageBox.addEventListener("input", () => {

        const totalCharacters =
            messageBox.value.length;

        charCount.textContent =
            totalCharacters;

        if (totalCharacters > 150) {
            charCount.style.color = "#dc3545";
        }
        else if (totalCharacters > 75) {
            charCount.style.color = "#fd7e14";
        }
        else {
            charCount.style.color = "#198754";
        }

    });

    //js for showing activate portions 

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 120;

            const sectionHeight =
                section.clientHeight;

            if (
                pageYOffset >= sectionTop &&
                pageYOffset < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {
                link.classList.add("active");
            }

        });

    });

    // gets triggered for animation 

    const observer =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        }, {
            threshold: 0.15
        });

    document
        .querySelectorAll(".card, .css-card, .stack-box")
        .forEach(element => {

            element.classList.add("hidden");
            observer.observe(element);

        });

});