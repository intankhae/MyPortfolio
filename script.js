
// DAFTAR PROJECT PORTFOLIO
const projects = [
    {
        name: "WebPortofolio",
        description: "A personal portfolio website to showcase my profile, skills, and projects.",
        language: "HTML",
        link: "https://github.com/intankhae"
    },
    {
        name: "E-Commerce Website",
        description: "An online shopping website where users can browse products and explore an online store.",
        language: "HTML, CSS, JavaScript",
        link: "https://github.com/intankhae"
    },
    {
        name: "Personal Profile Website",
        description: "A personal website introducing my profile, background, and interests.",
        language: "HTML & CSS",
        link: "https://github.com/intankhae"
    },
    {
        name: "Interactive Calculator",
        description: "A simple calculator website with interactive mathematical operations.",
        language: "JavaScript",
        link: "https://github.com/intankhae"
    },
    {
        name: "Responsive Landing Page",
        description: "A modern landing page with a responsive layout using HTML, CSS, and Bootstrap.",
        language: "Bootstrap",
        link: "https://github.com/intankhae"
    }
];


// MENAMPILKAN PROJECT
const projectContainer = document.getElementById("githubProjects");

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

projectContainer.innerHTML = projects.map(project => `
    <div class="col-md-6 col-lg-4">
        <div class="github-card h-100">

            <div class="github-card-icon">
                <i class="bi bi-folder2-open"></i>
            </div>

            <h3>${escapeHTML(project.name)}</h3>

            <p>${escapeHTML(project.description)}</p>

            <span class="github-language">
                <i class="bi bi-code-slash"></i>
                ${escapeHTML(project.language)}
            </span>

            <a href="${project.link}"
               target="_blank"
               rel="noopener"
               class="github-button">

                View on GitHub
                <i class="bi bi-arrow-up-right"></i>

            </a>

        </div>
    </div>
`).join("");


// TAHUN OTOMATIS DI FOOTER
document.getElementById("year").textContent =
    new Date().getFullYear();


// NAVBAR SAAT SCROLL
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {
    navbar.classList.toggle(
        "scrolled",
        window.scrollY > 50
    );
});


// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    backToTop.classList.toggle(
        "show",
        window.scrollY > 300
    );
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// NAVBAR MOBILE
const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navbarMenu.classList.contains("show")) {
            bootstrap.Collapse
                .getOrCreateInstance(navbarMenu)
                .hide();
        }
    });
});
