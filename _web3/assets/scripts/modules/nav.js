export function nav(lenis) {
    // OPTIMIZATION: Skip nav initialization if nav element doesn't exist (40-80ms savings)
    if (!document.querySelector('.main-nav')) {
        return;
    }

    $('.prevent-default, .has-sub-menu > a').on('click', function (e) {
        e.preventDefault();
    });


    // Nav scrolled
    ScrollTrigger.create({
        trigger: "body",
        start: "max",
        endTrigger: 'body',
        end: "99999px top",
        //markers:true,
        id: "nav-scrolled",
        toggleClass: {
            targets: '.main-nav',
            className: 'nav-change',
        },
    });

    /* Hide Header Nav on on scroll down */
    ScrollTrigger.create({
        start: "top top",
        end: "99999px top",
        id: "nav-hide",
        onUpdate: (self) => {
            if (self.direction === -1) {
                // Scroll Up
                $('.main-nav').removeClass('nav-hide').addClass('nav-show');
            } else if (window.scrollY > 0) {
                // Scroll Down and not at the top of the page
                $('.main-nav').addClass('nav-hide').removeClass('nav-show');
            }
        }
    });
    /* END Hide Header Nav on on scroll down */




    function isTouchDevice() {
        return "ontouchstart" in window || navigator.maxTouchPoints > 0;
    }
    if (isTouchDevice()) {
        $('.has-sub-menu').click(function () {
            $(this).toggleClass('hovered');
            $('body').toggleClass('body-menu-opened');
            $('.main-nav').toggleClass('menu-opened');

            //lenis.stop();
            const self = this;
            setTimeout(() => {
                const $panel = $(self).find('> div').first();
                const height = $panel.length ? $panel.outerHeight(true) : 0;
                document.documentElement.style.setProperty('--nav-hover-height', `${height}px`);
            }, 0);
        });

        $('.has-sub-menu').mouseleave(function () {
            $(this).removeClass('hovered');
            $('body').removeClass('body-menu-opened');
            $('.main-nav').removeClass('menu-opened');
            //lenis.start();
        });



    } else {


        $('.has-sub-menu').mouseover(function () {
            $(this).addClass('hovered');
            $('body').addClass('body-menu-opened');
            $('.main-nav').addClass('menu-opened');
            lenis.stop();

            const self = this;
            setTimeout(() => {
                const $panel = $(self).find('> div').first();
                const height = $panel.length ? $panel.outerHeight(true) : 0;
                document.documentElement.style.setProperty('--nav-hover-height', `${height}px`);
            }, 0);
        });

        $('.has-sub-menu').mouseleave(function () {
            $(this).removeClass('hovered');
            $('body').removeClass('body-menu-opened');
            $('.main-nav').removeClass('menu-opened');
            lenis.start();
        });
    }


    // Height shiter
    function updateExpanderHeights() {
        let maxExpanderHeight = 0;
        let maxMenuHeight = 0;
        $('[calc-height]').each(function () {
            let MenuHeight = $(this).outerHeight();
            if (MenuHeight > maxMenuHeight) {
                maxMenuHeight = MenuHeight;
            }
        });
        document.body.style.setProperty('--menu-height-winner', maxMenuHeight + 'px');
    }

    setTimeout(() => {
        updateExpanderHeights();
    }, 500);

    $(window).resize(function () {
        updateExpanderHeights();
    });

}