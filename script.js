document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const data = window.CluckInData;

    // 1. Hero Hire / Work Mode Toggle
    const heroToggle = document.getElementById("heroToggle");
    const modeButtons = document.querySelectorAll(".hero-toggle-btn");
    const heroSubtitle = document.getElementById("heroSubtitle");
    const heroCtaBtn = document.getElementById("heroCtaBtn");
    const heroCtaLabel = document.getElementById("heroCtaLabel");

    const HERO_MODES = {
        hire: {
            subtitle: "Hire freelancers, part-timers, and full-time pros in one place\u2014built for clients and HR teams that move fast.",
            ctaLabel: "Start Hiring",
            ctaHref: "post-job.html"
        },
        work: {
            subtitle: "Land freelance projects, part-time roles, or your next full-time career\u2014all from a single profile.",
            ctaLabel: "Explore Opportunities",
            ctaHref: "category.html?cat=graphics-design"
        }
    };

    let modeFadeTimer = null;

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-mode") || "hire";
            if (heroToggle) {
                heroToggle.setAttribute("data-active", mode);
            }
            modeButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-selected", String(isActive));
            });

            const cfg = HERO_MODES[mode] || HERO_MODES.hire;
            if (heroSubtitle) heroSubtitle.classList.add("is-fading");
            if (heroCtaLabel) heroCtaLabel.classList.add("is-fading");

            clearTimeout(modeFadeTimer);
            modeFadeTimer = setTimeout(() => {
                if (heroSubtitle) {
                    heroSubtitle.textContent = cfg.subtitle;
                    heroSubtitle.classList.remove("is-fading");
                }
                if (heroCtaLabel) {
                    heroCtaLabel.textContent = cfg.ctaLabel;
                    heroCtaLabel.classList.remove("is-fading");
                }
                if (heroCtaBtn) heroCtaBtn.setAttribute("href", cfg.ctaHref);
            }, 150);
        });
    });

    // 1b. Stats Count-Up Animation on Scroll
    const statsSection = document.getElementById("stats-section");
    const statValues = document.querySelectorAll(".stat-value[data-target]");
    let statsAnimated = false;

    function animateStatValues() {
        if (statsAnimated) return;
        statsAnimated = true;

        statValues.forEach((el) => {
            const startVal = Number(el.getAttribute("data-start") || 0);
            const target = Number(el.getAttribute("data-target") || 0);
            const suffix = el.getAttribute("data-suffix") || "";
            const duration = 1500;
            const startTime = performance.now();

            el.classList.add("is-counting");

            function tick(now) {
                const elapsed = Math.min(1, (now - startTime) / duration);
                const eased = 1 - Math.pow(1 - elapsed, 3);
                const current = Math.round(startVal + (target - startVal) * eased);
                el.textContent = `${current.toLocaleString("en-US")}${suffix}`;

                if (elapsed >= 0.78) {
                    el.classList.remove("is-counting");
                }

                if (elapsed < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.classList.remove("is-counting");
                    el.textContent = `${target.toLocaleString("en-US")}${suffix}`;
                }
            }

            el.textContent = `${startVal.toLocaleString("en-US")}${suffix}`;
            requestAnimationFrame(tick);
        });
    }

    if (statsSection && statValues.length > 0) {
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            animateStatValues();
                            observer.disconnect();
                        }
                    });
                },
                { threshold: 0.25 }
            );
            observer.observe(statsSection);
        } else {
            animateStatValues();
        }
    }

    // 2. Hero 3-Slide Carousel with Animated Progress Bar Indicator
    const slides = document.querySelectorAll(".hero-slide-img");
    const slots = document.querySelectorAll(".carousel-slot");
    let currentSlide = 0;
    let slideTimer = null;

    function goToSlide(index) {
        if (!slides.length || !slots.length) return;
        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((img, idx) => {
            img.classList.toggle("active", idx === currentSlide);
        });

        slots.forEach((slot, idx) => {
            slot.classList.remove("active");
            if (idx === currentSlide) {
                // Force reflow so the 5s progress bar animation restarts cleanly
                void slot.offsetWidth;
                slot.classList.add("active");
            }
        });
    }

    function startAutoSlide() {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
    }

    slots.forEach((slot) => {
        slot.addEventListener("click", () => {
            const idx = Number(slot.getAttribute("data-slide") || 0);
            goToSlide(idx);
            startAutoSlide();
        });
    });

    if (slides.length > 0) {
        startAutoSlide();
    }

    // 3. Job Openings: 8 Category Tabs + 2x4 Job Grid + Explore Category
    const tabsTrack = document.getElementById("categoryTabsTrack");
    const tabsNextBtn = document.getElementById("tabsNextBtn");
    const jobsGrid = document.getElementById("landingJobsGrid");
    const exploreBtn = document.getElementById("exploreCategoryBtn");

    if (!data || !tabsTrack || !jobsGrid) return;

    const categories = data.CATEGORIES;
    let activeCategoryIndex = 0;

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function isSaved(jobTitle) {
        return store ? store.isJobSaved(jobTitle) : false;
    }

    function renderCategoryTabs() {
        tabsTrack.innerHTML = "";
        categories.forEach((cat, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "category-tab-btn" + (idx === activeCategoryIndex ? " active" : "");
            btn.textContent = cat.name;
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(idx === activeCategoryIndex));

            btn.addEventListener("click", () => {
                selectCategory(idx);
            });

            tabsTrack.appendChild(btn);
        });
    }

    function renderLandingJobs(catSlug) {
        const jobs = data.getJobsByCategory(catSlug).slice(0, 8);
        jobsGrid.innerHTML = "";

        jobs.forEach((job) => {
            const card = document.createElement("article");
            card.className = "job-listing-card";
            const savedClass = isSaved(job.title) ? " saved" : "";
            const applyHref = `apply-job.html?job=${encodeURIComponent(job.title)}&company=${encodeURIComponent(job.company)}`;

            card.innerHTML = `
                <div class="job-card-thumb-wrap">
                    <img src="${escapeHtml(job.image)}" alt="${escapeHtml(job.title)}" class="job-card-thumb">
                    <button type="button" class="card-bookmark-btn${savedClass}" aria-label="Save ${escapeHtml(job.title)}">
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

    function selectCategory(idx) {
        activeCategoryIndex = (idx + categories.length) % categories.length;
        const activeCat = categories[activeCategoryIndex];

        const tabBtns = tabsTrack.querySelectorAll(".category-tab-btn");
        tabBtns.forEach((btn, i) => {
            const isSelected = i === activeCategoryIndex;
            btn.classList.toggle("active", isSelected);
            btn.setAttribute("aria-selected", String(isSelected));
            if (isSelected) {
                btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
            }
        });

        renderLandingJobs(activeCat.slug);

        if (exploreBtn) {
            exploreBtn.setAttribute("href", `category.html?cat=${encodeURIComponent(activeCat.slug)}`);
        }
    }

    if (tabsNextBtn) {
        tabsNextBtn.addEventListener("click", () => {
            selectCategory(activeCategoryIndex + 1);
        });
    }

    renderCategoryTabs();
    selectCategory(0);
});
