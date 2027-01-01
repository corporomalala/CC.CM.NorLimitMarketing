export function buttonHovers() {
    const mainNavLinks = gsap.utils.toArray('.btn');
    mainNavLinks.forEach(link => {
        let buttonFill = link.querySelector('.button-fill');
        gsap.set(buttonFill, {background: 'conic-gradient(from -90deg, var(--btn-stroke) 0%, transparent 0%)'});

        link.addEventListener('mouseenter', e => {
            gsap.to(buttonFill, {background: 'conic-gradient(from -90deg, var(--btn-stroke) 100%, transparent 100%)', duration: 0.8, ease: 'expo.inOut'});
        });
        link.addEventListener('mouseleave', e => {
            link.classList.add('btn-hover-off');
            gsap.to(buttonFill, {background: 'conic-gradient(from -90deg, var(--btn-stroke) 0%, transparent 0%)', duration: 0.8, ease: 'expo.inOut'});
        });
        link.ontransitionend = function() {
            link.classList.remove('btn-hover-off');
        }
    });
}