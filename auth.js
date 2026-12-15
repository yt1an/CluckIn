document.addEventListener("DOMContentLoaded", () => {
    const store = window.CluckInStore;

    // 1. Save chosen role on welcome.html
    const roleCards = document.querySelectorAll(".role-card[data-role]");
    roleCards.forEach((card) => {
        card.addEventListener("click", () => {
            const role = card.getAttribute("data-role");
            if (store && role) {
                store.setRole(role);
            }
        });
    });

    // 4. Toggle password visibility for all password fields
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

    // 2. Handle signup.html
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        const params = new URLSearchParams(window.location.search);
        const urlRole = params.get("role");
        const activeRole = urlRole || (store ? store.getRole() : "") || "applicant";
        if (store && urlRole) {
            store.setRole(urlRole);
        }

        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            clearFormError(signupForm);

            const textInputs = signupForm.querySelectorAll('input[type="text"]');
            const passwordInputs = signupForm.querySelectorAll(".password-field");

            const firstName = textInputs[0] ? textInputs[0].value.trim() : "";
            const lastName = textInputs[1] ? textInputs[1].value.trim() : "";
            const email = textInputs[2] ? textInputs[2].value.trim() : "";
            const password = passwordInputs[0] ? passwordInputs[0].value : "";
            const confirmPassword = passwordInputs[1] ? passwordInputs[1].value : "";

            if (passwordInputs.length > 1 && password !== confirmPassword) {
                showFormError(signupForm, "Passwords do not match. Please try again.");
                return;
            }

            if (store) {
                store.setRole(activeRole);
                store.setUser({
                    firstName,
                    lastName,
                    email,
                    role: activeRole
                });
            }

            redirectByRole(activeRole);
        });
    }

    // 3. Handle login.html
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            clearFormError(loginForm);

            const identifierInput = loginForm.querySelector('input[type="text"]');
            const email = identifierInput ? identifierInput.value.trim() : "";
            const role = (store ? store.getRole() : "") || "applicant";
            const existingUser = store ? store.getUser() : null;

            if (store) {
                store.setUser({
                    firstName: (existingUser && existingUser.firstName) || email.split("@")[0] || "CluckIn",
                    lastName: (existingUser && existingUser.lastName) || "",
                    email,
                    role
                });
            }

            redirectByRole(role);
        });
    }
});
