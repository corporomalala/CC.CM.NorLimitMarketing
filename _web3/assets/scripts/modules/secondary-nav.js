export function secondaryNav() {
    setTimeout(() => {
        
        // Get all the elements
        const titleHolders = document.querySelectorAll('.title-holder');
        titleHolders.forEach((titleHolder) => {
            const parent = titleHolder.parentElement;
            const startTrigger = parent.querySelector('.titleStart');
            const endTrigger = parent.querySelector('.titleEnd');
            ScrollTrigger.create({
                trigger: startTrigger,
                endTrigger: endTrigger,
                start: "top top",
                // end: () => `bottom ${endTrigger.offsetTop}px`,
                //markers: true,
                toggleClass: {
                    targets: titleHolder,
                    className: 'sticky', // add the 'sticky' class
                },
            });
        });
    
        ScrollTrigger.create({
            start: "top top",
            end: "99999px top",
            onUpdate: (self) => {
                if (self.direction === -1) {
                    // Scroll Up
                    $('.title-holder').removeClass('nav-hide').addClass('nav-show');
                } else if (window.scrollY > 0) {
                    // Scroll Down and not at the top of the page
                    $('.title-holder').addClass('nav-hide').removeClass('nav-show');
                }
            }
        });
         
    }, 1000);
}