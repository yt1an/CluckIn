document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const dashTitle = document.querySelector(".dash-title");
    const isCompanyDash = dashTitle && dashTitle.textContent.toLowerCase().includes("company");
    const isApplicantDash = dashTitle && dashTitle.textContent.toLowerCase().includes("applicant");

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // Update user pill and hero greeting if logged in
    const activeUser = store ? store.getUser() : null;
    const userPill = document.querySelector(".user-pill-btn");
    if (activeUser && activeUser.name && userPill) {
        userPill.textContent = `${activeUser.name} \u25BE`;
        const heroSub = document.querySelector(".dash-hero .hero-subtitle");
        if (heroSub && isApplicantDash) {
            const firstName = activeUser.name.split(" ")[0];
            heroSub.textContent = `Welcome back, ${firstName}. Your next opportunity is one step closer.`;
        } else if (heroSub && isCompanyDash) {
            heroSub.textContent = `Welcome back, ${activeUser.name}. Let's build your team, one great match at a time.`;
        }
    }

    // Filter pill button cycle
    const filterBtn = document.querySelector(".filter-pill-btn");
    if (filterBtn) {
        const options = isCompanyDash
            ? ["November 2026 \u25BE", "October 2026 \u25BE", "Last 30 days \u25BE"]
            : ["Last 30 days \u25BE", "Last 7 days \u25BE", "All time \u25BE"];
        let optIdx = 0;
        filterBtn.addEventListener("click", () => {
            optIdx = (optIdx + 1) % options.length;
            filterBtn.textContent = options[optIdx];
            filterBtn.classList.add("active");
        });
    }

    // =========================================
    // Company Dashboard Dynamic Rendering
    // =========================================
    if (isCompanyDash && store) {
        const postedJobs = store.getPostedJobs();
        const applications = store.getApplications();
        const tables = document.querySelectorAll(".table-panel");
        const jobsTableBody = tables[0] ? tables[0].querySelector("tbody") : null;
        const jobsFootnote = tables[0] ? tables[0].querySelector(".table-footnote") : null;
        const applicantsTableBody = tables[1] ? tables[1].querySelector("tbody") : null;

        if (jobsTableBody && postedJobs.length > 0) {
            for (let i = postedJobs.length - 1; i >= 0; i -= 1) {
                const job = postedJobs[i];
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>
                        <div class="cell-primary">${escapeHtml(job.title)}</div>
                        <div class="cell-secondary">${escapeHtml(job.category || "Design")} &middot; ${escapeHtml(job.location || "New York")} &middot; ${escapeHtml(job.employmentType || "Full-time")}</div>
                    </td>
                    <td class="cell-bold">${job.applicantsCount || 0} applicants</td>
                    <td><span class="status-badge badge-active">${escapeHtml(job.status || "Active")}</span></td>
                    <td>${escapeHtml(job.postedDate || "Today")}</td>
                    <td>${escapeHtml(job.closingDate || "Next month")}</td>
                    <td class="cell-action"><button type="button" class="dots-btn" aria-label="Options">&bull;&bull;&bull;</button></td>
                `;
                jobsTableBody.prepend(tr);
            }
        }

        if (applicantsTableBody && applications.length > 0) {
            for (let i = applications.length - 1; i >= 0; i -= 1) {
                const app = applications[i];
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>
                        <div class="cell-primary">${escapeHtml(app.applicantName)}</div>
                        <div class="cell-secondary">${escapeHtml(app.email)}</div>
                    </td>
                    <td class="cell-bold">${escapeHtml(app.jobTitle)}</td>
                    <td>${escapeHtml(app.experience || "3-5 years")}</td>
                    <td><span class="status-badge badge-neutral">${escapeHtml(app.stage || "New")}</span></td>
                    <td>${escapeHtml(app.receivedLabel || "Today")}</td>
                    <td class="cell-action"><a href="apply-job.html" class="row-arrow-link">&rarr;</a></td>
                `;
                applicantsTableBody.prepend(tr);
            }
        }

        // Update KPI counters dynamically
        const statValues = document.querySelectorAll(".stats-grid .stat-value");
        if (statValues[0]) {
            statValues[0].textContent = String(8 + postedJobs.length);
        }
        if (statValues[1]) {
            statValues[1].textContent = String(248 + applications.length);
        }

        const pipelineCounts = document.querySelectorAll(".pipeline-count");
        if (pipelineCounts[0]) {
            pipelineCounts[0].textContent = String(248 + applications.length);
        }

        if (jobsFootnote && jobsTableBody) {
            const shownCount = jobsTableBody.querySelectorAll("tr").length;
            jobsFootnote.textContent = `Showing ${shownCount} of ${8 + postedJobs.length} active jobs`;
        }
    }

    // =========================================
    // Applicant Dashboard Dynamic Rendering
    // =========================================
    if (isApplicantDash && store) {
        const applications = store.getApplications();
        const appsTablePanel = document.querySelector(".table-panel");
        const appsTableBody = appsTablePanel ? appsTablePanel.querySelector("tbody") : null;
        const appsFootnote = appsTablePanel ? appsTablePanel.querySelector(".table-footnote") : null;

        if (appsTableBody && applications.length > 0) {
            for (let i = applications.length - 1; i >= 0; i -= 1) {
                const app = applications[i];
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>
                        <div class="cell-primary">${escapeHtml(app.jobTitle)}</div>
                        <div class="cell-secondary">${escapeHtml(app.location || "New York")} &middot; ${escapeHtml(app.workArrangement || "Full-time")}</div>
                    </td>
                    <td class="cell-bold">${escapeHtml(app.company || "CluckIn")}</td>
                    <td>${escapeHtml(app.appliedDate || "Today")}</td>
                    <td><span class="status-badge badge-active">${escapeHtml(app.status || "In review")}</span></td>
                    <td class="cell-action"><a href="apply-job.html?job=${encodeURIComponent(app.jobTitle)}&company=${encodeURIComponent(app.company || "CluckIn")}" class="accent-action-link">View details &rarr;</a></td>
                `;
                appsTableBody.prepend(tr);
            }
        }

        const statValues = document.querySelectorAll(".stats-grid .stat-value");
        if (statValues[0]) {
            statValues[0].textContent = String(12 + applications.length);
        }
        if (statValues[1]) {
            statValues[1].textContent = String(6 + applications.length);
        }

        function updateSavedJobsCounter() {
            if (!statValues[3]) return;
            const savedCount = store.getSavedJobs().length;
            statValues[3].textContent = String(8 + savedCount);
        }

        updateSavedJobsCounter();

        if (appsFootnote && appsTableBody) {
            const shownCount = appsTableBody.querySelectorAll("tr").length;
            appsFootnote.textContent = `Showing ${shownCount} of ${12 + applications.length} applications`;
        }

        // Persist bookmark toggles on recommended job cards
        const recCards = document.querySelectorAll(".rec-card");
        recCards.forEach((card) => {
            const btn = card.querySelector(".bookmark-btn");
            const roleEl = card.querySelector(".rec-role");
            const companyEl = card.querySelector(".rec-company");
            if (!btn || !roleEl) return;

            const title = roleEl.textContent.trim();
            const company = companyEl ? companyEl.textContent.trim() : "CluckIn";
            const jobKey = `${title}::${company}`;

            if (store.isJobSaved(jobKey)) {
                btn.classList.add("saved");
            }

            btn.addEventListener("click", () => {
                btn.classList.remove("is-popping");
                void btn.offsetWidth;
                btn.classList.add("is-popping");
                const result = store.toggleSavedJob({
                    key: jobKey,
                    title,
                    company
                });
                btn.classList.toggle("saved", result.saved);
                updateSavedJobsCounter();
                store.showToast(result.saved ? `Saved "${title}"` : `Removed "${title}" from saved jobs`);
            });
        });
    } else {
        // Fallback bookmark toggle if not on applicant dashboard
        const bookmarkBtns = document.querySelectorAll(".bookmark-btn");
        bookmarkBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                btn.classList.remove("is-popping");
                void btn.offsetWidth;
                btn.classList.add("is-popping");
                btn.classList.toggle("saved");
            });
        });
    }

    // Sub-tab active state toggle & section filtering
    const subTabs = document.querySelectorAll(".sub-tab");
    subTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            subTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            const label = tab.textContent.trim().toLowerCase();
            if (isCompanyDash) {
                const analytics = document.querySelector(".two-col-analytics");
                const tables = document.querySelectorAll(".table-panel");
                if (label === "overview") {
                    if (analytics) analytics.classList.remove("is-hidden");
                    tables.forEach((t) => t.classList.remove("is-hidden"));
                } else if (label === "my jobs") {
                    if (analytics) analytics.classList.add("is-hidden");
                    if (tables[0]) tables[0].classList.remove("is-hidden");
                    if (tables[1]) tables[1].classList.add("is-hidden");
                } else if (label === "applicants") {
                    if (analytics) analytics.classList.add("is-hidden");
                    if (tables[0]) tables[0].classList.add("is-hidden");
                    if (tables[1]) tables[1].classList.remove("is-hidden");
                } else {
                    if (analytics) analytics.classList.remove("is-hidden");
                    tables.forEach((t) => t.classList.remove("is-hidden"));
                }
            } else if (isApplicantDash) {
                const twoCol = document.querySelector(".two-col-applicant");
                const appsTable = document.querySelector(".table-panel");
                const recSection = document.querySelector(".recommended-section");
                if (label === "overview") {
                    if (twoCol) twoCol.classList.remove("is-hidden");
                    if (appsTable) appsTable.classList.remove("is-hidden");
                    if (recSection) recSection.classList.remove("is-hidden");
                } else if (label === "my applications") {
                    if (twoCol) twoCol.classList.add("is-hidden");
                    if (appsTable) appsTable.classList.remove("is-hidden");
                    if (recSection) recSection.classList.add("is-hidden");
                } else if (label === "saved jobs") {
                    if (twoCol) twoCol.classList.add("is-hidden");
                    if (appsTable) appsTable.classList.add("is-hidden");
                    if (recSection) recSection.classList.remove("is-hidden");
                } else {
                    if (twoCol) twoCol.classList.remove("is-hidden");
                    if (appsTable) appsTable.classList.remove("is-hidden");
                    if (recSection) recSection.classList.remove("is-hidden");
                }
            }
        });
    });
});
