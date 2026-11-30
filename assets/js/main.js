/*
 * Adapted from Dimension by HTML5 UP (html5up.net | @ajlkn).
 * Free for personal and commercial use under CCA 3.0 (html5up.net/license).
 */

const header = document.querySelector("#header");
const footer = document.querySelector("#footer");
const main = document.querySelector("#main");
const panels = Array.from(main.querySelectorAll("article"));
const navigation = Array.from(header.querySelectorAll("nav a"));

let activePanel = null;

function closePanel() {
    window.location.hash = "";
}

function syncPanel() {
    const nextPanel = panels.find(panel => window.location.hash === "#" + panel.id) || null;
    if (nextPanel === activePanel && main.hidden === !nextPanel) return;

    const previousPanel = activePanel;
    activePanel = nextPanel;
    document.body.classList.toggle("is-article-visible", Boolean(activePanel));
    main.hidden = !activePanel;
    header.hidden = Boolean(activePanel);
    footer.hidden = Boolean(activePanel);

    for (const panel of panels) {
        panel.hidden = panel !== activePanel;
        panel.classList.toggle("active", panel === activePanel);
    }

    window.scrollTo(0, 0);
    if (activePanel) {
        activePanel.querySelector("h2").focus({ preventScroll: true });
    } else if (previousPanel) {
        navigation.find(link => link.hash === "#" + previousPanel.id)?.focus({ preventScroll: true });
    }
}

for (const panel of panels) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "close";
    button.textContent = "Close";
    button.setAttribute("aria-label", "Close panel");
    button.addEventListener("click", closePanel);
    panel.append(button);
}

window.addEventListener("hashchange", syncPanel);
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && activePanel) closePanel();
});
document.addEventListener("click", event => {
    if (activePanel && !activePanel.contains(event.target)) closePanel();
});

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
syncPanel();
requestAnimationFrame(() => document.body.classList.remove("is-preload"));
