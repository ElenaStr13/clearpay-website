export function initNavigation() {
    const links = document.querySelectorAll(
        ".site-nav a"
    );

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    links.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}