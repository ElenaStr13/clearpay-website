export function initFeatures() {
    const buttons = document.querySelectorAll(
        "[data-filter]"
    );

    const cards = document.querySelectorAll(
        "[data-category]"
    );

    const status = document.querySelector(
        "#filter-status"
    );

    if (!buttons.length || !cards.length) return;

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.filter;

            buttons.forEach(item => {
                const isActive = item === button;

                item.classList.toggle("active", isActive);

                item.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            let visibleCount = 0;

            cards.forEach(card => {
                const isVisible =
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory;

                card.hidden = !isVisible;

                if (isVisible) {
                    visibleCount++;
                }
            });

            if (status) {
                status.textContent =
                    `Showing ${visibleCount} features`;
            }
        });
    });
}