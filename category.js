document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const searchForm = document.getElementById("categorySearchForm");
    const searchInput = document.getElementById("categorySearchInput");
    const tagLinks = document.querySelectorAll(".tag-link");
    const jobsGrid = document.querySelector(".category-jobs-grid");
    const pageHeading = document.querySelector(".category-page-heading");
    const newsletterForm = document.getElementById("newsletterForm");

    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("category");
    const queryParam = params.get("q");

    if (categoryParam && pageHeading) {
        pageHeading.textContent = `Jobs as ${categoryParam}`;
    }

    function createListingCard(job) {
        const article = document.createElement("article");
        article.className = "listing-card";

        const title = job.title || "Graphic Designer";
        const company = job.company || "CluckIn";
        const posted = job.postedLabel || "POSTED JUST NOW";
        const applyHref = `apply-job.html?job=${encodeURIComponent(title)}&company=${encodeURIComponent(company)}`;

        article.innerHTML = `
            <div class="listing-card-inner">
                <div class="listing-header">
                    <div class="listing-company">
                        <img src="img/logo.png" alt="${escapeHtml(company)}" class="listing-company-logo">
                        <span class="listing-company-name">${escapeHtml(company)}</span>
                    </div>
                    <button type="button" class="bookmark-btn" aria-label="Save job">
                        <svg class="bookmark-icon" viewBox="0 0 24 24">
                            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
                        </svg>
                    </button>
                </div>
                <hr class="listing-divider">
                <h3 class="listing-role">${escapeHtml(title)}</h3>
                <div class="listing-footer">
                    <a href="${applyHref}" class="apply-btn">Apply</a>
                </div>
            </div>
            <div class="listing-posted">${escapeHtml(posted)}</div>
        `;
        return article;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // Render any newly posted jobs from localStorage at the top of the grid
    if (jobsGrid && store) {
        const postedJobs = store.getPostedJobs();
        for (let i = postedJobs.length - 1; i >= 0; i -= 1) {
            const cardEl = createListingCard(postedJobs[i]);
            jobsGrid.prepend(cardEl);
        }
    }

    function wireBookmarks() {
        const cards = document.querySelectorAll(".listing-card");
        cards.forEach((card, index) => {
            const btn = card.querySelector(".bookmark-btn");
            const roleEl = card.querySelector(".listing-role");
            const companyEl = card.querySelector(".listing-company-name");
            if (!btn || !roleEl) return;

            const title = roleEl.textContent.trim();
            const company = companyEl ? companyEl.textContent.trim() : "CluckIn";
            const jobKey = `${title}::${company}::${index}`;

            if (store && store.isJobSaved(jobKey)) {
                btn.classList.add("saved");
            }

            btn.addEventListener("click", () => {
                if (!store) {
                    btn.classList.toggle("saved");
                    return;
                }
                const result = store.toggleSavedJob({
                    key: jobKey,
                    title,
                    company,
                    location: "New York, NY",
                    type: "Full-time"
                });
                btn.classList.toggle("saved", result.saved);
                store.showToast(result.saved ? `Saved "${title}"` : `Removed "${title}" from saved jobs`);
            });
        });
    }

    function filterListings(rawQuery) {
        if (!jobsGrid) return;
        const query = String(rawQuery || "").trim().toLowerCase();
        const cards = jobsGrid.querySelectorAll(".listing-card");
        let visibleCount = 0;

        cards.forEach((card) => {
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

    wireBookmarks();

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

    if (queryParam && searchInput) {
        searchInput.value = queryParam;
        filterListings(queryParam);
    }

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
