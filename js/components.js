async function loadComponent(selector, path) {
    const container = document.querySelector(selector);

    if (!container) return;

    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(`Failed to load: ${path}`);
    }

    container.innerHTML = await response.text();
}

export async function loadComponents() {
    await Promise.all([
        loadComponent(
            "#header-placeholder",
            "./components/header.html"
        ),
        loadComponent(
            "#footer-placeholder",
            "./components/footer.html"
        )
    ]);
}