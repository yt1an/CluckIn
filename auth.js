document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;

    // Save selected role on welcome.html
    const roleCards = document.querySelectorAll(".role-card[data-role]");
    roleCards.forEach((card) => {
        card.addEventListener("click", () => {
            const role = card.getAttribute("data-role");
            if (store && role) {
                store.setPendingRole(role);
            }
        });
    });

    // Toggle password visibility for all password fields
    const toggleButtons = document.querySelectorAll(".toggle-password");
    toggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = btn.parentElement.querySelector(".password-field");
            if (input) {
                input.type = input.type === "password" ? "text" : "password";
            }
        });
    });

    function showFormError(form, message) {
        let errorEl = form.querySelector(".auth-error");
        if (!errorEl) {
            errorEl = document.createElement("p");
            errorEl.className = "auth-error";
            const submitBtn = form.querySelector(".auth-submit-btn");
            form.insertBefore(errorEl, submitBtn);
        }
        errorEl.textContent = message;
    }

    function clearFormError(form) {
        const errorEl = form.querySelector(".auth-error");
        if (errorEl) {
            errorEl.remove();
        }
    }

    function redirectByRole(role) {
        if (role === "company") {
            window.location.href = "company-dashboard.html";
        } else {
            window.location.href = "applicant-dashboard.html";
        }
    }

    // Handle Signup Form
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        const params = new URLSearchParams(window.location.search);
        const urlRole = params.get("role");
        if (urlRole && store) {
            store.setPendingRole(urlRole);
        }

        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            clearFormError(signupForm);

            const textInputs = signupForm.querySelectorAll('input[type="text"]');
            const passwordInputs = signupForm.querySelectorAll(".password-field");
            const fullName = textInputs[0] ? textInputs[0].value.trim() : "CluckIn User";
            const identifier = textInputs[1] ? textInputs[1].value.trim() : "";
            const password = passwordInputs[0] ? passwordInputs[0].value : "";
            const confirmPassword = passwordInputs[1] ? passwordInputs[1].value : "";

            if (passwordInputs.length > 1 && password !== confirmPassword) {
                showFormError(signupForm, "Passwords do not match. Please try again.");
                return;
            }

            const role = urlRole || (store ? store.getPendingRole() : "") || "applicant";
            if (store) {
                store.setUser({
                    name: fullName || (role === "company" ? "CluckIn" : "Maya Chen"),
                    identifier,
                    role,
                    loggedInAt: new Date().toISOString()
                });
            }

            redirectByRole(role);
        });
    }

    // Handle Login Form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            clearFormError(loginForm);

            const identifierInput = loginForm.querySelector('input[type="text"]');
            const keepLoggedIn = loginForm.querySelector(".auth-checkbox");
            const identifier = identifierInput ? identifierInput.value.trim() : "";
            const existingUser = store ? store.getUser() : null;

            let role = (existingUser && existingUser.role) || (store ? store.getPendingRole() : "") || "applicant";
            if (identifier.toLowerCase().includes("company") || identifier.toLowerCase().includes("hr")) {
                role = "company";
            }

            const displayName =
                (existingUser && existingUser.name) ||
                (identifier.includes("@") ? identifier.split("@")[0] : identifier) ||
                (role === "company" ? "CluckIn" : "Maya Chen");

            if (store) {
                store.setUser({
                    name: displayName,
                    identifier,
                    role,
                    keepLoggedIn: keepLoggedIn ? keepLoggedIn.checked : false,
                    loggedInAt: new Date().toISOString()
                });
            }

            redirectByRole(role);
        });
    }
});
