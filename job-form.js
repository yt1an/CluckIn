document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;
    const params = new URLSearchParams(window.location.search);

    // Newsletter signup
    const newsletterForm = document.getElementById("newsletterForm");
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

    // Bookmark toggle on sidebar summary card
    const summaryBookmark = document.querySelector(".summary-card .bookmark-btn");
    if (summaryBookmark) {
        const roleEl = document.querySelector(".summary-role");
        const companyEl = document.querySelector(".summary-company-name");
        const title = roleEl ? roleEl.textContent.replace(/\s+/g, " ").trim() : "Graphic Designer";
        const company = companyEl ? companyEl.textContent.trim() : "CluckIn";
        const jobKey = `${title}::${company}`;

        if (store && store.isJobSaved(jobKey)) {
            summaryBookmark.classList.add("saved");
        }

        summaryBookmark.addEventListener("click", () => {
            summaryBookmark.classList.remove("is-popping");
            void summaryBookmark.offsetWidth;
            summaryBookmark.classList.add("is-popping");
            if (!store) {
                summaryBookmark.classList.toggle("saved");
                return;
            }
            const result = store.toggleSavedJob({
                key: jobKey,
                title,
                company
            });
            summaryBookmark.classList.toggle("saved", result.saved);
            store.showToast(result.saved ? `Saved "${title}"` : `Removed "${title}" from saved jobs`);
        });
    }

    // =========================================
    // post-job.html: Live Preview & Submit
    // =========================================
    const companyJobForm = document.getElementById("companyJobForm");
    if (companyJobForm) {
        const jobTitleInput = document.getElementById("jobTitle");
        const deptInput = document.getElementById("departmentTeam");
        const empTypeInput = document.getElementById("employmentType");
        const expLevelInput = document.getElementById("experienceLevel");
        const officeLocInput = document.getElementById("officeLocation");
        const arrangementSelect = document.getElementById("roleArrangement");

        const previewRole = document.getElementById("previewRoleTitle");
        const previewTeam = document.getElementById("previewTeamName");
        const previewLocation = document.getElementById("previewLocation");
        const previewEmpType = document.getElementById("previewEmpType");
        const previewExpLevel = document.getElementById("previewExpLevel");

        function updatePreview() {
            if (previewRole && jobTitleInput) {
                previewRole.textContent = jobTitleInput.value.trim() || "Job Title";
            }
            if (previewTeam && deptInput) {
                previewTeam.textContent = deptInput.value.trim() || "Team";
            }
            if (previewLocation && officeLocInput && arrangementSelect) {
                const loc = officeLocInput.value.trim() || "Location";
                const arr = arrangementSelect.value || "Hybrid";
                previewLocation.textContent = `${loc} \u00B7 ${arr}`;
            }
            if (previewEmpType && empTypeInput) {
                previewEmpType.textContent = empTypeInput.value.trim() || "Full-time";
            }
            if (previewExpLevel && expLevelInput) {
                previewExpLevel.textContent = expLevelInput.value.trim() || "Mid-level";
            }
        }

        [jobTitleInput, deptInput, empTypeInput, expLevelInput, officeLocInput, arrangementSelect].forEach((el) => {
            if (el) {
                el.addEventListener("input", updatePreview);
                el.addEventListener("change", updatePreview);
            }
        });

        companyJobForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const user = store ? store.getUser() : null;
            const companyName = (user && user.role === "company" && user.name) ? user.name : "CluckIn";

            const jobData = {
                title: jobTitleInput ? jobTitleInput.value.trim() : "Graphic Designer",
                team: deptInput ? deptInput.value.trim() : "Brand & Creative Team",
                employmentType: empTypeInput ? empTypeInput.value.trim() : "Full-Time",
                experienceLevel: expLevelInput ? expLevelInput.value.trim() : "3+ Years",
                location: officeLocInput ? officeLocInput.value.trim() : "Brooklyn, New York",
                arrangement: arrangementSelect ? arrangementSelect.value : "Hybrid",
                salaryRange: (document.getElementById("salaryRange") || {}).value || "",
                startDate: (document.getElementById("targetStartDate") || {}).value || "",
                skills: (document.getElementById("roleSkills") || {}).value || "",
                summary: (document.getElementById("roleSummary") || {}).value || "",
                company: companyName,
                category: "Design"
            };

            if (store) {
                store.addPostedJob(jobData);
                store.showToast("Job posted successfully! Redirecting to dashboard...");
            }

            setTimeout(() => {
                window.location.href = "company-dashboard.html";
            }, 650);
        });
    }

    // =========================================
    // apply-job.html: Job Param, File Preview & Submit
    // =========================================
    const applicantForm = document.getElementById("applicantForm");
    if (applicantForm) {
        const jobParam = params.get("job");
        const companyParam = params.get("company");

        if (jobParam) {
            const heroSub = document.querySelector(".form-hero .hero-subtitle");
            const breadcrumbCurrent = document.querySelector(".breadcrumb-current");
            const summaryRole = document.querySelector(".summary-role");
            const targetCompany = companyParam || "CluckIn";

            if (heroSub) {
                heroSub.textContent = `Apply for ${jobParam} at ${targetCompany}. Show us what you can create.`;
            }
            if (breadcrumbCurrent) {
                breadcrumbCurrent.textContent = `${jobParam} application`;
            }
            if (summaryRole) {
                summaryRole.textContent = jobParam;
            }
        }

        if (companyParam) {
            const summaryCompany = document.querySelector(".summary-company-name");
            if (summaryCompany) {
                summaryCompany.textContent = companyParam;
            }
        }

        const resumeInput = document.getElementById("resumeInput");
        const uploadedFileName = document.getElementById("uploadedFileName");
        const uploadedFileMeta = document.getElementById("uploadedFileMeta");

        if (resumeInput && uploadedFileName && uploadedFileMeta) {
            resumeInput.addEventListener("change", () => {
                const file = resumeInput.files && resumeInput.files[0];
                if (!file) return;

                uploadedFileName.textContent = file.name;
                const ext = file.name.includes(".") ? file.name.split(".").pop().toUpperCase() : "FILE";
                const sizeKB = Math.max(1, Math.round(file.size / 1024));
                const sizeLabel = sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
                uploadedFileMeta.textContent = `${ext} \u00B7 ${sizeLabel} \u00B7 Uploaded`;
            });
        }

        applicantForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const firstName = (document.getElementById("firstName") || {}).value || "";
            const lastName = (document.getElementById("lastName") || {}).value || "";
            const email = (document.getElementById("emailAddress") || {}).value || "";
            const cityState = (document.getElementById("cityState") || {}).value || "";
            const relevantExp = (document.getElementById("relevantExp") || {}).value || "3-5 years";
            const workArrangement = (document.getElementById("workArrangement") || {}).value || "Hybrid";
            const resumeName = uploadedFileName ? uploadedFileName.textContent.trim() : "Resume.pdf";

            const summaryRole = document.querySelector(".summary-role");
            const summaryCompany = document.querySelector(".summary-company-name");

            const application = {
                applicantName: `${firstName} ${lastName}`.trim() || "Maya Chen",
                email: email.trim(),
                location: cityState.trim() || "New York",
                experience: relevantExp,
                workArrangement,
                resumeName,
                jobTitle: summaryRole ? summaryRole.textContent.replace(/\s+/g, " ").trim() : "Graphic Designer",
                company: summaryCompany ? summaryCompany.textContent.trim() : "CluckIn"
            };

            if (store) {
                store.addApplication(application);
                store.showToast("Application submitted! Redirecting to dashboard...");
            }

            setTimeout(() => {
                window.location.href = "applicant-dashboard.html";
            }, 650);
        });
    }
});
