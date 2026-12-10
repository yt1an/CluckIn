document.addEventListener("DOMContentLoaded", () => {
    // Sub-tab active state toggle
    const subTabs = document.querySelectorAll(".sub-tab");
    subTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            subTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
        });
    });

    // Bookmark toggle on recommended job cards
    const bookmarkBtns = document.querySelectorAll(".bookmark-btn");
    bookmarkBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.classList.toggle("saved");
        });
    });
});