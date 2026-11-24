document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const tagLinks = document.querySelectorAll(".tag-link");
    const newsletterForm = document.getElementById("newsletterForm");

    // Clicking a tag fills the hero search bar
    tagLinks.forEach((tag) => {
        tag.addEventListener("click", (e) => {
            e.preventDefault();
            searchInput.value = tag.textContent.trim();
            searchInput.focus();
        });
    });

    // Prevent page reload on hero search submit
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
            console.log("Searching for:", query);
        }
    });

    // Handle newsletter signup submit
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        if (emailInput.value.trim()) {
            console.log("Newsletter subscribed:", emailInput.value.trim());
            emailInput.value = "";
        }
    });
});