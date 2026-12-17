(function (global) {
    const KEYS = {
        USER: "cluckin_user",
        PENDING_ROLE: "cluckin_pending_role",
        POSTED_JOBS: "cluckin_posted_jobs",
        APPLICATIONS: "cluckin_applications",
        SAVED_JOBS: "cluckin_saved_jobs",
        NEWSLETTER: "cluckin_newsletter_subscribers"
    };

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (err) {
            // Ignore storage quota errors in restricted environments
        }
    }

    function getUser() {
        return readJSON(KEYS.USER, null);
    }

    function setUser(user) {
        writeJSON(KEYS.USER, user);
        return user;
    }

    function clearUser() {
        localStorage.removeItem(KEYS.USER);
    }

    function getPendingRole() {
        return localStorage.getItem(KEYS.PENDING_ROLE) || "";
    }

    function setPendingRole(role) {
        if (role) {
            localStorage.setItem(KEYS.PENDING_ROLE, role);
        }
    }

    function getPostedJobs() {
        return readJSON(KEYS.POSTED_JOBS, []);
    }

    function addPostedJob(job) {
        const jobs = getPostedJobs();
        const entry = Object.assign(
            {
                id: "job_" + Date.now(),
                status: "Active",
                postedLabel: "POSTED JUST NOW",
                postedDate: formatShortDate(new Date()),
                closingDate: formatShortDate(new Date(Date.now() + 30 * 86400000)),
                applicantsCount: 0
            },
            job
        );
        jobs.unshift(entry);
        writeJSON(KEYS.POSTED_JOBS, jobs);
        return entry;
    }

    function getApplications() {
        return readJSON(KEYS.APPLICATIONS, []);
    }

    function addApplication(application) {
        const apps = getApplications();
        const entry = Object.assign(
            {
                id: "app_" + Date.now(),
                status: "In review",
                stage: "New",
                appliedDate: formatShortDate(new Date()),
                receivedLabel: "Today"
            },
            application
        );
        apps.unshift(entry);
        writeJSON(KEYS.APPLICATIONS, apps);
        return entry;
    }

    function getSavedJobs() {
        return readJSON(KEYS.SAVED_JOBS, []);
    }

    function isJobSaved(jobKey) {
        if (!jobKey) return false;
        const normalized = String(jobKey).trim().toLowerCase();
        return getSavedJobs().some(
            (item) => String(item.key || item.title || "").trim().toLowerCase() === normalized
        );
    }

    function toggleSavedJob(jobOrKey) {
        const jobObj = typeof jobOrKey === "string" ? { key: jobOrKey, title: jobOrKey } : (jobOrKey || {});
        const saved = getSavedJobs();
        const key = String(jobObj.key || jobObj.title || "").trim().toLowerCase();
        if (!key) return { saved: false, list: saved };

        const idx = saved.findIndex(
            (item) => String(item.key || item.title || "").trim().toLowerCase() === key
        );

        let isNowSaved = false;
        if (idx >= 0) {
            saved.splice(idx, 1);
            isNowSaved = false;
        } else {
            saved.unshift(
                Object.assign(
                    {
                        key: key,
                        savedAt: new Date().toISOString()
                    },
                    jobObj
                )
            );
            isNowSaved = true;
        }

        writeJSON(KEYS.SAVED_JOBS, saved);
        return { saved: isNowSaved, list: saved };
    }

    function getNewsletterSubscribers() {
        return readJSON(KEYS.NEWSLETTER, []);
    }

    function addNewsletterSubscriber(email) {
        const trimmed = String(email || "").trim();
        if (!trimmed) return false;
        const list = getNewsletterSubscribers();
        if (!list.includes(trimmed.toLowerCase())) {
            list.push(trimmed.toLowerCase());
            writeJSON(KEYS.NEWSLETTER, list);
        }
        return true;
    }

    function formatShortDate(date) {
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    }

    function showToast(message) {
        if (!message) return;
        let toast = document.querySelector(".cluckin-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.className = "cluckin-toast";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2800);
    }

    global.CluckInStore = {
        KEYS,
        getUser,
        setUser,
        clearUser,
        getRole: getPendingRole,
        setRole: setPendingRole,
        getPendingRole,
        setPendingRole,
        getPostedJobs,
        addPostedJob,
        getApplications,
        addApplication,
        getSavedJobs,
        isJobSaved,
        toggleSavedJob,
        getNewsletterSubscribers,
        addNewsletter: addNewsletterSubscriber,
        addNewsletterSubscriber,
        showToast
    };
})(window);
