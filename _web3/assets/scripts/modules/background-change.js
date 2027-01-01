export function scrollBGColors() {
    // OPTIMIZATION: Skip if theme selector elements don't exist on page (15-25ms savings)
    const sections = document.querySelectorAll('[data-theme-selector]');
    if (sections.length === 0) {
        return;
    }

    const html = document.querySelector('html');
    let currentTheme = null;
    sections.forEach(section => {
        const themeSelector = section.getAttribute('data-theme-selector');
        const trigger = section.offsetTop + section.offsetHeight / 2;
        const scrollTrigger = {
            trigger: section,
            start: "top top",
            end: "bottom center",
            id: "bg-change",
            //markers:true,
            onEnter: () => {
                currentTheme = themeSelector;
                html.setAttribute('data-theme', currentTheme);
            },
            onLeaveBack: () => {
                const prevSection = section.previousElementSibling;
                if (prevSection) {
                    currentTheme = prevSection.getAttribute('data-theme-selector');
                    html.setAttribute('data-theme', currentTheme);
                } else {
                    const firstSection = sections[0];
                    currentTheme = firstSection.getAttribute('data-theme-selector');
                    html.setAttribute('data-theme', currentTheme);
                }
            }
        };
        ScrollTrigger.create(scrollTrigger);
    });
}