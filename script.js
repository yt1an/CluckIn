document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const tagLinks = document.querySelectorAll(".tag-link");
    const newsletterForm = document.getElementById("newsletterForm");
    const categoryCards = document.querySelectorAll(".category-card");
    const jobGrids = document.querySelectorAll(".job-grid");

    function filterHomeCards(rawQuery) {
        const query = String(rawQuery || "").trim().toLowerCase();

        categoryCards.forEach((card) => {
            const text = card.textContent.trim().toLowerCase();
            card.classList.toggle("is-hidden", Boolean(query) && !text.includes(query));
        });

        jobGrids.forEach((grid) => {
            const cards = grid.querySelectorAll(".job-card");
            let visibleCount = 0;

            cards.forEach((card) => {
                const title = card.textContent.trim().toLowerCase();
                const matches = !query || title.includes(query);
                card.classList.toggle("is-hidden", !matches);
                if (matches) visibleCount += 1;
            });

            let emptyMsg = grid.querySelector(".empty-state-msg");
            if (visibleCount === 0 && query) {
                if (!emptyMsg) {
                    emptyMsg = document.createElement("p");
                    emptyMsg.className = "empty-state-msg";
                    grid.appendChild(emptyMsg);
                }
                emptyMsg.textContent = `No jobs matching "${rawQuery.trim()}" in this section.`;
            } else if (emptyMsg) {
                emptyMsg.remove();
            }
        });
    }

    // Clicking a tag fills the hero search bar and filters live
    tagLinks.forEach((tag) => {
        tag.addEventListener("click", (e) => {
            e.preventDefault();
            if (!searchInput) return;
            searchInput.value = tag.textContent.trim();
            searchInput.focus();
            filterHomeCards(searchInput.value);
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            filterHomeCards(searchInput.value);
        });
    }

    // Filter live on hero search submit without page reload
    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            filterHomeCards(searchInput.value);
        });
    }

    // Handle newsletter signup submit
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("newsletterEmail");
            const email = emailInput ? emailInput.value.trim() : "";
            if (email) {
                if (store) {
                    store.addNewsletterSubscriber(email);
                    store.showToast("Subscribed to the CluckIn newsletter!");
                }
                emailInput.value = "";
            }
        });
    }
});
