window.addEventListener("scroll", function() {
    const navbar = document.getElementById("navbar");
    
    // Jika user scroll ke bawah lebih dari 50px
    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
});