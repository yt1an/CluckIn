document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const data = window.CluckInData;
    if (!data) return;

    const params = new URLSearchParams(window.location.search);
    const catSlug = params.get("cat") || "graphics-design";
    const category = data.getCategoryBySlug(catSlug);

    const bannerArt = document.getElementById("categoryBannerArt");
    const bannerTitle = document.getElementById("categoryBannerTitle");
    const bannerSubtitle = document.getElementById("categoryBannerSubtitle");
    const subcatTrack = document.getElementById("subcatTrack");
    const subcatPrevBtn = document.getElementById("subcatPrevBtn");
    const subcatNextBtn = document.getElementById("subcatNextBtn");
    const searchForm = document.getElementById("categorySearchForm");
    const searchInput = document.getElementById("categorySearchInput");
    const jobsGrid = document.getElementById("categoryJobsGrid");
    const paginationBar = document.getElementById("paginationBar");
    const faqHeading = document.getElementById("faqHeading");
    const faqList = document.getElementById("faqList");

    const SUBCAT_ICONS = {
        pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
        brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>',
        monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
        sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>',
        code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        smartphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
        database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
        shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        default: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>'
    };

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    document.title = `${category.name} — CluckIn`;
    if (bannerArt) bannerArt.setAttribute("src", `img/banners/${category.slug}.svg`);
    if (bannerTitle) bannerTitle.textContent = category.name;
    if (bannerSubtitle) bannerSubtitle.textContent = category.subtitle;
    if (faqHeading) faqHeading.textContent = `${category.name} FAQs`;

    let activeSubcatSlug = "";
    let searchQuery = params.get("q") || "";
    let currentPage = 1;
    const PAGE_SIZE = 20;

    if (searchInput && searchQuery) {
        searchInput.value = searchQuery;
    }

    function getAllCategoryJobs() {
        const baseJobs = data.getJobsByCategory(category.slug);
        const posted = store ? store.getPostedJobs() : [];
        const extra = posted
            .filter((j) => !j.category || j.category.toLowerCase().includes(category.name.split(" ")[0].toLowerCase()))
            .map((j, idx) => ({
                id: j.id || `posted-${idx}`,
                title: j.title || "Open Role",
                categorySlug: category.slug,
                categoryName: category.name,
                subcategorySlug: "",
                subcategoryName: "",
                company: j.company || "CluckIn",
                posted: "Just now",
                pay: j.salaryRange || "Competitive Salary",
                location: `${j.location || "Remote"} · ${j.arrangement || "Hybrid"}`,
                type: j.employmentType || "Full-Time",
                image: category.images[0]
            }));
        return extra.concat(baseJobs);
    }

    function renderSubcategories() {
        if (!subcatTrack) return;
        subcatTrack.innerHTML = "";

        category.subcategories.forEach((sub) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "subcat-chip" + (activeSubcatSlug === sub.slug ? " active" : "");
            const iconSvg = SUBCAT_ICONS[sub.icon] || SUBCAT_ICONS.default;
            btn.innerHTML = `${iconSvg}<span>${escapeHtml(sub.name)}</span>`;

            btn.addEventListener("click", () => {
                activeSubcatSlug = activeSubcatSlug === sub.slug ? "" : sub.slug;
                currentPage = 1;
                renderSubcategories();
                renderJobsAndPagination();
            });

            subcatTrack.appendChild(btn);
        });
    }

    function renderJobsAndPagination() {
        if (!jobsGrid || !paginationBar) return;

        let filtered = getAllCategoryJobs();
        if (activeSubcatSlug) {
            filtered = filtered.filter((j) => j.subcategorySlug === activeSubcatSlug);
        }
        if (searchQuery.trim()) {
            const q = searchQuery.trim().toLowerCase();
            filtered = filtered.filter((j) =>
                `${j.title} ${j.company} ${j.location} ${j.type} ${j.subcategoryName}`.toLowerCase().includes(q)
            );
        }

        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (currentPage > totalPages) currentPage = 1;

        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

        jobsGrid.innerHTML = "";
        if (pageItems.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-state-msg";
            empty.textContent = "No roles matched your filter. Try clearing your search or selecting another sub-category.";
            jobsGrid.appendChild(empty);
        } else {
            pageItems.forEach((job) => {
                const card = document.createElement("article");
                card.className = "job-listing-card";
                const isSaved = store ? store.isJobSaved(job.title) : false;
                const applyHref = `apply-job.html?job=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`;

                card.innerHTML = `
                    <div class="job-card-thumb-wrap">
                        <img src="${escapeHtml(job.image)}" alt="${escapeHtml(job.title)}" class="job-card-thumb">
                        <button type="button" class="card-bookmark-btn${isSaved ? " saved" : ""}" aria-label="Save ${escapeHtml(job.title)}">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="job-card-body">
                        <a href="${applyHref}" class="job-card-link">${escapeHtml(job.title)}</a>
                        <div class="job-card-meta">${escapeHtml(job.company)} &middot; ${escapeHtml(job.posted)}</div>
                        <div class="job-card-pay">${escapeHtml(job.pay)}</div>
                        <div class="job-card-badges">
                            <span class="job-badge">${escapeHtml(job.location)}</span>
                            <span class="job-badge">${escapeHtml(job.type)}</span>
                        </div>
                    </div>
                `;

                const bookmarkBtn = card.querySelector(".card-bookmark-btn");
                if (bookmarkBtn) {
                    bookmarkBtn.addEventListener("click", () => {
                        bookmarkBtn.classList.remove("is-popping");
                        void bookmarkBtn.offsetWidth;
                        bookmarkBtn.classList.add("is-popping");
                        if (!store) {
                            bookmarkBtn.classList.toggle("saved");
                            return;
                        }
                        const res = store.toggleSavedJob({
                            key: job.title,
                            title: job.title,
                            company: job.company,
                            location: job.location,
                            type: job.type
                        });
                        bookmarkBtn.classList.toggle("saved", res.saved);
                        store.showToast(res.saved ? `Saved "${job.title}"` : `Removed "${job.title}" from saved jobs`);
                    });
                }

                jobsGrid.appendChild(card);
            });
        }

        // Render pagination
        paginationBar.innerHTML = "";
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "page-btn";
        prevBtn.innerHTML = "&larr;";
        prevBtn.disabled = currentPage <= 1;
        prevBtn.setAttribute("aria-label", "Previous page");
        prevBtn.addEventListener("click", () => {
            if (currentPage > 1) {
                currentPage -= 1;
                renderJobsAndPagination();
                window.scrollTo({ top: 240, behavior: "smooth" });
            }
        });
        paginationBar.appendChild(prevBtn);

        for (let p = 1; p <= totalPages; p += 1) {
            const pageBtn = document.createElement("button");
            pageBtn.type = "button";
            pageBtn.className = "page-btn" + (p === currentPage ? " active" : "");
            pageBtn.textContent = String(p);
            pageBtn.setAttribute("aria-label", `Page ${p}`);
            pageBtn.addEventListener("click", () => {
                currentPage = p;
                renderJobsAndPagination();
                window.scrollTo({ top: 240, behavior: "smooth" });
            });
            paginationBar.appendChild(pageBtn);
        }

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "page-btn";
        nextBtn.innerHTML = "&rarr;";
        nextBtn.disabled = currentPage >= totalPages;
        nextBtn.setAttribute("aria-label", "Next page");
        nextBtn.addEventListener("click", () => {
            if (currentPage < totalPages) {
                currentPage += 1;
                renderJobsAndPagination();
                window.scrollTo({ top: 240, behavior: "smooth" });
            }
        });
        paginationBar.appendChild(nextBtn);
    }

    function renderFaqs() {
        if (!faqList) return;
        faqList.innerHTML = "";
        category.faqs.forEach((item, idx) => {
            const wrapper = document.createElement("div");
            wrapper.className = "faq-item";

            wrapper.innerHTML = `
                <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-ans-${idx}">
                    <span>${escapeHtml(item.q)}</span>
                    <svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"/>
                    </svg>
                </button>
                <div class="faq-answer" id="faq-ans-${idx}">${escapeHtml(item.a)}</div>
            `;

            const trigger = wrapper.querySelector(".faq-trigger");
            trigger.addEventListener("click", () => {
                const willOpen = !wrapper.classList.contains("open");
                faqList.querySelectorAll(".faq-item.open").forEach((openItem) => {
                    openItem.classList.remove("open");
                    const openBtn = openItem.querySelector(".faq-trigger");
                    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
                });
                if (willOpen) {
                    wrapper.classList.add("open");
                    trigger.setAttribute("aria-expanded", "true");
                }
            });

            faqList.appendChild(wrapper);
        });
    }

    if (subcatPrevBtn && subcatTrack) {
        subcatPrevBtn.addEventListener("click", () => {
            subcatTrack.scrollBy({ left: -240, behavior: "smooth" });
        });
    }

    if (subcatNextBtn && subcatTrack) {
        subcatNextBtn.addEventListener("click", () => {
            subcatTrack.scrollBy({ left: 240, behavior: "smooth" });
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value;
            currentPage = 1;
            renderJobsAndPagination();
        });
    }

    if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (e) => {
            e.preventDefault();
            searchQuery = searchInput.value;
            currentPage = 1;
            renderJobsAndPagination();
        });
    }

    renderSubcategories();
    renderJobsAndPagination();
    renderFaqs();
});
