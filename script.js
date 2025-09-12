// Smooth scroll for nav links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        document.getElementById(targetId).scrollIntoView({behavior: "smooth"});
    });
});

// Optional: floating animations for project images
const projectImgs = document.querySelectorAll('.project-card img');
projectImgs.forEach(img => {
    img.style.animation = "float 4s ease-in-out infinite";
});

// Add future JS functionality here if needed (animations, interactivity)
