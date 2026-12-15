document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const searchForm = document.getElementById("categorySearchForm");
    const searchInput = document.getElementById("categorySearchInput");
    const tagLinks = document.querySelectorAll(".tag-link");
    const jobsGrid = document.querySelector(".category-jobs-grid");
    const newsletterForm = document.getElementById("newsletterForm");

    function getSavedList() {
        return store && typeof store.getSavedJobs === "function" ? store.getSavedJobs() : [];
    }

    function isRoleSaved(roleTitle) {
        const normalized = String(roleTitle || "").trim().toLowerCase();
        return getSavedList().some((item) => {
            if (typeof item === "string") {
                return item.trim().toLowerCase() === normalized;
            }
            return String(item.title || item.key || "").trim().toLowerCase() === normalized;
        });
    }

    // 1 & 2. Restore and toggle .bookmark-btn saved state via CluckInStore
    const cards = document.querySelectorAll(".listing-card");
    cards.forEach((card) => {
        const btn = card.querySelector(".bookmark-btn");
        const roleEl = card.querySelector(".listing-role");
        if (!btn || !roleEl) return;

        const roleTitle = roleEl.textContent.trim();
        if (isRoleSaved(roleTitle)) {
            btn.classList.add("saved");
        }

        btn.addEventListener("click", () => {
            btn.classList.toggle("saved");
            if (store && typeof store.toggleSavedJob === "function") {
                store.toggleSavedJob(roleTitle);
            }
        });
    });

    // 3. Tag click autofill & search form card filtering
    function filterListings(rawQuery) {
        if (!jobsGrid) return;
        const query = String(rawQuery || "").trim().toLowerCase();
        const listingCards = jobsGrid.querySelectorAll(".listing-card");
        let visibleCount = 0;

        listingCards.forEach((card) => {
            const text = card.textContent.trim().toLowerCase();
            const matches = !query || text.includes(query);
            card.classList.toggle("is-hidden", !matches);
            if (matches) visibleCount += 1;
        });

        let emptyMsg = jobsGrid.querySelector(".empty-state-msg");
        if (visibleCount === 0 && query) {
            if (!emptyMsg) {
                emptyMsg = document.createElement("p");
                emptyMsg.className = "empty-state-msg";
                jobsGrid.appendChild(emptyMsg);
            }
            emptyMsg.textContent = `No listings found matching "${rawQuery.trim()}".`;
        } else if (emptyMsg) {
            emptyMsg.remove();
        }
    }

    tagLinks.forEach((tag) => {
        tag.addEventListener("click", (e) => {
            e.preventDefault();
            if (!searchInput) return;
            searchInput.value = tag.textContent.trim();
            searchInput.focus();
            filterListings(searchInput.value);
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            filterListings(searchInput.value);
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            filterListings(searchInput.value);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("newsletterEmail");
            const email = emailInput ? emailInput.value.trim() : "";
            if (email) {
                if (store && typeof store.addNewsletter === "function") {
                    store.addNewsletter(email);
                }
                emailInput.value = "";
            }
        });
    }
});
