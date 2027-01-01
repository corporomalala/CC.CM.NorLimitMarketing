export default function horizontalCircles() {

    ScrollTrigger.matchMedia({
        "(min-width:768px)": function () {
            // Define the select and selectAll functions
            const select = (e) => document.querySelector(e);

            const selectAll = (e) => document.querySelectorAll(e);
            const tracks = selectAll(".sticky-element");

            document.querySelectorAll('.hori-expand').forEach(element => {
                let contentHeight = element.scrollHeight;
                element.style.setProperty('--content-height', `${contentHeight}px`);
            });



            tracks.forEach((track, i) => {
                let trackWrapper = track.querySelectorAll(".track");
                let trackFlex = track.querySelectorAll(".track-flex");
                let allImgs = track.querySelectorAll(".image");
                let progress = track.querySelectorAll(".progress--bar-total");

                let sliders = gsap.utils.toArray(".panel-wide");
                let thumbs = gsap.utils.toArray(".thumbs");
                let visible = gsap.utils.toArray(".visible");

                let trackWrapperWidth = () => {
                    let width = 0;
                    trackWrapper.forEach((el) => (width += el.offsetWidth));
                    return width;
                };

                let trackFlexWidth = () => {
                    let width = 0;
                    trackFlex.forEach((el) => (width += el.offsetWidth));
                    return width;
                };

                ScrollTrigger.defaults({

                });

                gsap.defaults({
                    ease: "none"
                });

                let scrollTween = gsap.to(trackWrapper, {
                    x: () => -trackWrapperWidth(i) + window.innerWidth,
                    scrollTrigger: {
                        trigger: track,
                        pin: true,
                        anticipatePin: 1,
                        //pinType: "transform",
                        scrub: 1,
                        start: "center center",
                        end: () => "+=" + (track.scrollWidth - window.innerWidth),
                        onRefresh: (self) => self.getTween().resetTo("totalProgress", 0),
                        // fixes a very minor issue where the progress was starting at 0.001.
                        invalidateOnRefresh: true,
                        id: 'id-one',
                    }
                });


                const listItems = document.querySelectorAll('.hori-content li');
                allImgs.forEach((img, i) => {
                    const index = i;
                    const tl = gsap.timeline({

                        scrollTrigger: {
                            trigger: img.parentNode, //.panel-wide
                            containerAnimation: scrollTween,
                            start: 'center 100%',
                            //end: 'center 28%',
                            end: window.innerWidth >= 768 ? 'center 28%' : 'center 0%', // Use 'center 28%' if window width is 768px or more, otherwise use 'center 0%'
                            scrub: true,
                            //markers:true,
                            invalidateOnRefresh: true,
                            id: 'id-two',
                            onLeave: () => {
                                // Remove the 'active' class from all list items
                                if (listItems.length > 0) {
                                    listItems.forEach((item) => item.classList.remove('active'));
                                    // Add the 'active' class to the corresponding list item
                                    const listItem = document.querySelector(`.hori-content .rel-${index + 1}`);
                                    if (listItem) { // Check if the element exists before trying to access its classList
                                        listItem.classList.add('active');
                                    } else {
                                        console.error(`Element with class .hori-content .rel-${index + 1} not found`);
                                    }
                                }
                            },
                            onEnterBack: () => {
                                if (listItems.length > 0) {
                                    // Remove the 'active' class from all list items
                                    listItems.forEach((item) => item.classList.remove('active'));
                                    // Add the 'active' class to the corresponding list item
                                    const listItem = document.querySelector(`.hori-content .rel-${index}`);
                                    if (listItem) { // Check if the element exists before trying to access its classList
                                        listItem.classList.add('active');
                                    } else {
                                        console.error(`Element with class .hori-content .rel-${index} not found`);
                                    }
                                }
                            },
                            onRefresh: (self) => {
                                if (self.start < 0) {
                                    self.animation.progress(
                                        gsap.utils.mapRange(
                                            self.start,
                                            self.end,
                                            0,
                                            1,
                                            0
                                        )
                                    );
                                }
                            },


                        },
                    });
                    tl.fromTo(img,
                        {
                            scale: '0.3',
                            opacity: 0
                        },
                        {
                            scale: '0.7',
                            opacity: 1,
                            duration: 0.4,
                        },
                    )
                        .to(img, { scale: '0.3', opacity: 0.05, });
                });

                sliders.forEach((slider, i) => {
                    let thumb = thumbs[i];
                    if (thumb) { // Check if thumb exists
                        let h2 = thumb.querySelector('h2'); // Get the h2 element inside the thumb
                        if (h2) { // Check if h2 exists
                            h2.onclick = () => {
                                gsap.to(window, {
                                    scrollTo: {
                                        y: "+=" + slider.getBoundingClientRect().left,
                                    },
                                    duration: 0.5,
                                    overwrite: "auto"
                                });
                            };
                        }
                    }
                });

            });
        }
    });

    ScrollTrigger.matchMedia({
        "(max-width:767px)": function () {
            // refresh page when going into this size
            document.querySelectorAll('.hori-expand').forEach(element => {
                let contentHeight = element.scrollHeight;
                element.style.setProperty('--content-height', `${contentHeight}px`);
            });

            // remove the first and last .panel-wide from dom befor initiating slider
            $('.panel-wide:first-child').remove();
            $('.panel-wide:last-child').remove();


            // external js: flickity.pkgd.js
            var $sliderMobile1 = $('.sliderMobile1').flickity({
                prevNextButtons: false,
                pageDots: false,
                wrapAround: true,
                contain: false,
                //watchCSS: true,
                adaptiveHeight: false,
                cellAlign: 'center',
                //fade:true,
                autoPlay: false,
            });



            // Flickity instance
            var JSsliderM1 = $sliderMobile1.data('flickity');
            // elements
            var $JSsliderMobileNavGroup1 = $('.JSsliderMobileNavGroup1');
            var $JSsliderMobileNavItem1 = $JSsliderMobileNavGroup1.find('li');

            // update selected cellButtons
            $sliderMobile1.on('select.flickity', function () {

                $JSsliderMobileNavItem1.filter('.active')
                    .removeClass('active');

                $JSsliderMobileNavItem1.eq(JSsliderM1.selectedIndex)
                    .addClass('active');
            });
            // select cell on button click
            $JSsliderMobileNavGroup1.on('click', 'li', function () {
                var index2 = $(this).index();
                $sliderMobile1.flickity('select', index2);
                $sliderMobile1.flickity('pausePlayer');
            });

            // previous
            $('.JSsliderMobileNavPrev1').on('click', function () {
                $sliderMobile1.flickity('previous');
            });
            // next
            $('.JSsliderMobileNavNext1').on('click', function () {
                $sliderMobile1.flickity('next');
            });

        }
    });
}