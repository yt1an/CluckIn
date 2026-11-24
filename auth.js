document.addEventListener("DOMContentLoaded", () => {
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

    // Prevent default reload on form submission
    const authForms = document.querySelectorAll(".auth-form");
    authForms.forEach((form) => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            console.log(`${form.id} submitted`);
        });
    });
});