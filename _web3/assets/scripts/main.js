// Default imports
import { animationsText } from "./modules/animations-text.js?v=6";
import { lazyload } from "./modules/lazyload.js";
import { nav } from "./modules/nav.js?v=2";
import { secondaryNav } from "./modules/secondary-nav.js";
import { scrollBGColors } from "./modules/background-change.js";
import { buttonHovers } from "./modules/buttons.js";
import { tabs } from "./modules/tabs.js";
import { initLazyLibraries } from "./modules/lazy-libraries.js";

// ACCESSIBILITY: Fix carousel aria-hidden issues
// Remove aria-hidden from carousel cells that contain focusable descendants (links)
function fixCarouselAccessibility() {
    // Fix Flickity carousel cells that have aria-hidden but contain focusable elements
    document.querySelectorAll('.carousel-cell[aria-hidden="true"]').forEach(cell => {
        // Check if cell contains any focusable elements (links, buttons)
        if (cell.querySelector('a, button')) {
            cell.removeAttribute('aria-hidden');
        }
    });
}

// Trigger autoplay on video elements after poster image has rendered (LCP strategy)
// Poster image loads first (fetchpriority="high" in preload), then video autoplays
// Wait for page to be interactive before starting video playback
// Wrapped in window.$ check to ensure jQuery is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            if (window.$) {
                $(".autoplayVideo").each(function () {
                    this.play();
                });
            }
        }, 800);
    });
} else {
    setTimeout(() => {
        if (window.$) {
            $(".autoplayVideo").each(function () {
                this.play();
            });
        }
    }, 800);
}

// OPTIMIZATION: Defer Lenis initialization until after LCP (60-120ms savings)
// Lenis RAF loop was running every frame during initial page load, blocking main thread
let lenis = null;
let lenisInitialized = false;

function initLenis() {
    if (lenisInitialized) return;
    
    // Check if Lenis is available (loaded from bundle)
    if (typeof window.Lenis === 'undefined') {
        return;
    }
    
    lenisInitialized = true;

    lenis = new window.Lenis({
        lerp: 0.09,
        wheelMultiplier: 1,
        smooth: true,
        duration: 1.3,
        direction: "vertical",
        smoothTouch: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.$) {
        $("[data-lenis-toggle]").on("click", function () {
            $(this).toggleClass("stop-scroll");
            if ($(this).hasClass("stop-scroll")) {
                lenis.stop();
            } else {
                lenis.start();
            }
        });
    }

    lenis.stop();
    nav(lenis);
}

// Initialize Lenis after initial load completes and LCP has been measured
if (document.readyState === 'loading') {
    window.addEventListener('load', () => {
        setTimeout(initLenis, 1500);
    });
} else {
    setTimeout(initLenis, 1500);
}

// Burger 🍔 - Wrapped in jQuery check
if (window.$) {
    $(".menu-opener").click(function () {
        $("html").toggleClass("overflow-hidden");
        $(".main-nav").toggleClass("menu-opened");
        $("body").toggleClass("mobile-menu-opened");
    });
}

document.addEventListener("DOMContentLoaded", function () {
    // Initialize lazy-loading for optional libraries (Flickity, Lity)
    initLazyLibraries();
    
    // Retry logic for GSAP initialization
    function initPageLoadAnimations() {
        if (typeof gsap === 'undefined') {
            setTimeout(initPageLoadAnimations, 500);
            return;
        }
        
        setTimeout(function () {

        // gsap.registerPlugin(GSDevTools);
        //GSDevTools.create();

        // Website loaded
        document.body.classList.add("website-loaded");
        const counter3 = document.querySelector(".counter-3");
        for (let i = 0; i < 2; i++) {
            for (let j = 0; j < 10; j++) {
                const div = document.createElement("div");
                div.className = "num";
                div.textContent = j;
                counter3.appendChild(div);
            }
        }
        const finalDiv = document.createElement("div");
        finalDiv.className = "num";
        finalDiv.textContent = "0";
        counter3.appendChild(finalDiv);

        // Batch DOM reads to avoid forced reflows
        const numHeight = counter3.querySelector(".num").clientHeight;
        const counter2 = document.querySelector(".counter-2");
        const counter1 = document.querySelector(".counter-1");
        const totalDistance = (counter3.querySelectorAll(".num").length - 1) * numHeight;

        function animate(counter, duration, delay = 0) {
            gsap.to(counter, {
                y: -totalDistance,
                duration: duration / 1,
                delay: delay / 2,
                ease: "power2.inOut",
            });
        }

        animate(counter3, 1.4);
        animate(counter2, 1.8);
        animate(counter1, 0.6, 2.4);

        // Stagger the numbers odometer
        gsap.to(".digit", {
            top: "-150px",
            stagger: {
                amount: 0.09,
            },
            delay: 1.5,
            duration: 1,
            ease: "power4.inOut",
        });

        // Swipe da loader up
        gsap.to(".loader", {
            scaleY: 0,
            duration: 1,
            delay: 1.4,
            ease: "power3.inOut",
            onComplete: function () {
                if (lenis) lenis.start();
                ScrollTrigger.refresh();
            },
        });

        gsap.to(".bar-horizontal", {
            scaleX: "100%",
            duration: 1.2,
            delay: 0.5,
            ease: "power2.inOut",
        });

        // Grow da vertical line pappa
        gsap.to(".bar-vertical", {
            scaleY: "100%",
            duration: 2,
            delay: 0.8,
            ease: "power2.inOut",
        });

        // Bring in the logo
        gsap.to(".animationScale", {
            scale: 1,
            duration: 1,
            delay: 3,
            ease: "power4.out",
            onComplete: function () {
                if (lenis) lenis.start();
            },
        });
        // Bring in the logo
        gsap.to(".animationRotateY", {
            scale: 1,
            rotateY: 180,
            duration: 0.8,
            delay: 2.5,
            ease: "power1.out",
            onComplete: function () {
                if (lenis) lenis.start();
                scrollBGColors();
            },
        });
        // Bring in the text
        gsap.to(".animationFade", {
            opacity: 1,
            duration: 2,
            delay: 2.5,
            ease: "power4.out",
        });
        // Menu line
        gsap.to(".animationLine", {
            scaleY: 1,
            duration: 2,
            delay: 2.25,
            ease: "power4.out",
        });
        // Menu line
        gsap.to(".word.open .letter", {
            y: 0,
            duration: 1,
            stagger: 0.1,
            delay: 2.25,
            ease: "back.inOut(3)",
        });

        gsap.from($("[anim-1] .char"), {
            delay: 3.2,
            opacity: 0,
            duration: 0.2,
            ease: "power1.out",
            stagger: { amount: 0.6 },
        });
        gsap.from($("[anim-fade]"), {
            delay: 3.5,
            opacity: 0,
            duration: 0.6,
            onComplete: function() {
                // Fix carousel accessibility after initial animations complete
                fixCarouselAccessibility();
            }
        });
        }, 310);
    }
    
    // Initialize animations
    initPageLoadAnimations();
});

function loadYouTubeVideo() {
    const button = document.getElementById('customPlay');
    if (button) {
        button.addEventListener('click', function() {
            const container = button.closest('.video-container-wrapper');
            const videoId = container.getAttribute('data-video-id');
            container.innerHTML = `
                <iframe class="position-absolute inset-0 h-100" 
                        width="100%" 
                        src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
                        title="YouTube video player" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        referrerpolicy="strict-origin-when-cross-origin" 
                        allowfullscreen></iframe>
            `;
        });
    }
}

// Add Gsap plugins - wait for GSAP to be available
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
} else {
    // Defer plugin registration until GSAP is available
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
            }
        }, 100);
    });
}

// Setup Barba.js hooks after it's loaded
function setupBarbaHooks() {
    if (typeof barba === 'undefined') {
        setTimeout(setupBarbaHooks, 100);
        return;
    }

barba.hooks.beforeEnter((data) => {
    tabs();
    
});

// Direct visits use the article's embed. Barba inserts its markup without running it.
let whitepaperFormsReady;
function initWhitepaperForm(container) {
    const target = "#hubspot-whitepaper-form";
    const mount = container.querySelector(target);
    if (!mount || mount.children.length || mount.dataset.hsPending) return;

    mount.dataset.hsPending = "true";
    if (!window.hbspt?.forms?.create && !whitepaperFormsReady) {
        whitepaperFormsReady = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://js-eu1.hsforms.net/forms/embed/v2.js";
            script.onload = () => resolve();
            script.onerror = () => {
                script.remove();
                reject(new Error("HubSpot forms could not load"));
            };
            document.head.appendChild(script);
        });
    }

    Promise.resolve(whitepaperFormsReady).then(() => {
        if (!mount.isConnected || mount.children.length || document.querySelector(target) !== mount) return;
        window.hbspt.forms.create({
            region: "eu1",
            portalId: "25874273",
            formId: "e4a1a4de-2896-462d-835e-ec98834a69d8",
            css: "", // Render inline so the existing article CSS applies.
            target,
        });
    }).catch((error) => {
        whitepaperFormsReady = undefined;
        delete mount.dataset.hsPending;
        console.error("Whitepaper form initialisation failed", error);
    });
}

barba.hooks.afterEnter((data) => {
    if (data.current.container && data.next.url.path === "/champagne-problems-the-ultimate-grocery-guide-to-selling-more-at-peak-without-increasing-risk/") {
        initWhitepaperForm(data.next.container);
    }

    setTimeout(() => {
        animationsText();
        //Cf7ThankYou();
        secondaryNav();
        loadYouTubeVideo();
        fixCarouselAccessibility();
        $(".autoplayVideo").each(function () {
            this.play();
        });
    }, 300);

    lazyload();

    buttonHovers();

    if (window.location.hash) {
        setTimeout(function () {
            $("html,body").animate(
                {
                    scrollTop: $(window.location.hash).offset().top,
                },
                1000
            );
        }, 1000);
    }

    $("a").on("click", function (event) {
        if (this.hash !== "") {
            event.preventDefault();

            var hash = this.hash;

            // Check if the lenis.scrollTo() method is available
            if (typeof lenis !== "undefined" && typeof lenis.scrollTo === "function") {
                lenis.scrollTo(hash, {
                    duration: 1,
                    offset: 0,
                });
            } else {
                $("html, body").animate(
                    {
                        scrollTop: $(hash).offset().top,
                    },
                    1000,
                    function () {
                        window.location.hash = hash;
                    }
                );
            }
        }
    });

    $(document).on("lity:open", function () {
        if (lenis) {
            lenis.stop();
            $(".lity").attr("data-lenis-prevent", "");
        }

        $("video").each(function () {
            this.pause();
        });
    });
    $(document).on("lity:close", function () {
        if (lenis) {
            lenis.start();
        }
        $("video").each(function () {
            this.play();
        });
    });

    const createFunctionExecutionTracker = () => {
        const executedFunctions = new Set();
        return (functionName) => {
            if (!executedFunctions.has(functionName)) {
                executedFunctions.add(functionName);
                return true;
            }
            return false;
        };
    };
    const shouldExecuteFunction = createFunctionExecutionTracker();
    const targetElement = data.next.container;
    const elementsWithFunction = targetElement.querySelectorAll("[data-function]");
    elementsWithFunction.forEach(async (element) => {
        const functionName = element.dataset.function;
        const delay = parseInt(element.dataset.functionDelay, 10) || 0;
        if (shouldExecuteFunction(functionName)) {
            try {
                const { default: dynamicFunction } = await import(`./modules/${functionName}.js?v=26`);
                if (typeof dynamicFunction === "function") {
                    setTimeout(() => {
                        dynamicFunction();
                    }, delay);
                } else {
                    console.warn(`Module for ${functionName} does not export a function.`);
                }
            } catch (error) {
                console.log(`Module for ${functionName} does not exist.`);
            }
        }
    });
});

let isFirstLoad = true;

barba.hooks.beforeLeave((data) => {
    const updateItems = $(data.next.html).find("[data-barba-update]");
    $("[data-barba-update]").each(function (index) {
        const updateItem = $(updateItems[index]).get(0);
        if (updateItem) {
            const newClasses = updateItem.classList.value;
            setTimeout(() => {
                $(this).attr("class", newClasses);
            }, 50);
        }
    });

    document.querySelector("html").classList.add("transitioning");

    $("body").removeClass("body-menu-opened");
    $("body").removeClass("mobile-menu-opened");
    $(".main-nav").removeClass("menu-opened");

    $(".main-nav").removeClass("nav-show");
    $(".main-nav").removeClass("nav-hide");
    $("html").removeClass("overflow-hidden");
    $("li").removeClass("hovered");
    setTimeout(() => {
        $("body").removeClass().addClass("website-loaded");
    }, 300);
    $(".main-nav").removeAttr("data-lenis-prevent");

    $("body").addClass("pe-none");

    isFirstLoad = false;
});

barba.hooks.afterLeave((data) => {
    let triggers = ScrollTrigger.getAll();
    triggers.forEach((trigger) => {
        let triggerElement = typeof trigger.trigger === "string" ? document.querySelector(trigger.trigger) : trigger.trigger;
        if (triggerElement && triggerElement.closest('[data-barba="container"]')) {
            trigger.kill();
        }
    });

    setTimeout(() => {
        scrollBGColors();
    }, 500);
});

barba.hooks.enter((data) => {});
}

// Initialize Barba hooks and config after barba loads
function initBarba() {
    if (typeof barba === 'undefined') {
        setTimeout(initBarba, 100);
        return;
    }

setupBarbaHooks();

barba.init({
    debug: true,
    timeout: 6000,
    once() {},
    views: [
        {
            namespace: "ai-workforce",
            beforeEnter(data) {
                // WORKFORCE AI
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .from(
                        ".svg-1-dot",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 2,
                            scale: 0,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .to(
                        ".svg-1-dot-color",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 2,
                            scale: 0.5,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .add("toolus")
                    .set(".svg-1-dot-a", { fill: "#E7D900", scale: 0 }, "toolus-=0.3")
                    .to(
                        ".svg-1-dot-a",
                        {
                            ease: "back.out(4)",
                            scale: 1,
                            duration: 0.3,
                        },
                        "<"
                    )
                    .set(".svg-1-dot-b", { fill: "#6B15D5" })
                    .to(".svg-1-dot-b", {
                        ease: "back.out(4)",
                        scale: 1,
                        duration: 0.3,
                    })
                    .set(".svg-1-dot-c", { fill: "#328FFF" })
                    .to(".svg-1-dot-c", {
                        ease: "back.out(4)",
                        scale: 1,
                        duration: 0.3,
                    });
            },
        },
        {
            namespace: "agentic-ai",
            beforeEnter(data) {
                // agentic AI
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .from(
                        ".svg-1-dot",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 2,
                            scale: 0,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .to(
                        ".svg-1-dot-color",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 2,
                            scale: 0.5,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .add("toolus")
                    .set(".svg-1-dot-a", { fill: "#E7D900", scale: 0 }, "toolus-=0.3")
                    .to(
                        ".svg-1-dot-a",
                        {
                            ease: "back.out(4)",
                            scale: 1,
                            duration: 0.3,
                        },
                        "<"
                    )
                    .set(".svg-1-dot-b", { fill: "#6B15D5" })
                    .to(".svg-1-dot-b", {
                        ease: "back.out(4)",
                        scale: 1,
                        duration: 0.3,
                    })
                    .set(".svg-1-dot-c", { fill: "#328FFF" })
                    .to(".svg-1-dot-c", {
                        ease: "back.out(4)",
                        scale: 1,
                        duration: 0.3,
                    });
            },
        },
        {
            namespace: "ai-transport-logistics",
            beforeEnter(data) {
                // TRANSPORT & LOGISTICS AI
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .to(
                        "#group-1 path",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 2,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .to(
                        "#group-2 path",
                        {
                            duration: 2,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.7"
                    )
                    .to(
                        "#group-2-color path",
                        {
                            fill: "#00FFA6",
                            stagger: 0.05,
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.8"
                    );
            },
        },
        {
            namespace: "ai-marketing",
            beforeEnter(data) {
                // MARKETING & MEDIA
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .to(
                        "#group-1 path",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .to(
                        "#group-2 path",
                        {
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.2"
                    )
                    .to(
                        "#group-3 path",
                        {
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.2"
                    )

                    .to(
                        "#group-4 path",
                        {
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.2"
                    )
                    .to(
                        "#group-4 path",
                        {
                            fill: "#328FFF",
                            stagger: 0.02,
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.8"
                    );
            },
        },
        {
            namespace: "ai-strategy-consulting",
            beforeEnter(data) {
                // AI STRATEGY & CONSULTING
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .to(
                        "#group-1 path",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .add("toolus")
                    .to(
                        "#group-2 path",
                        {
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.2"
                    )
                    .to(
                        "#group-3 path",
                        {
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "-=1.2"
                    )

                    .to(
                        "#group-1-color .group-1-color-a",
                        {
                            fill: "#E021A1",
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.6"
                    )
                    .to(
                        "#group-1-color .group-1-color-b",
                        {
                            fill: "#E021A1",
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.3"
                    )
                    .to(
                        "#group-1-color .group-1-color-c",
                        {
                            fill: "#E021A1",
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.3"
                    );
            },
        },
        {
            namespace: "agentic-ai",
            beforeEnter(data) {
                // AI BRAINS
                let tl1 = gsap.timeline({
                    defaults: { transformOrigin: "center", ease: "back.out(1.7)" },
                });
                tl1.add("start")

                    .set(".svg-1 path", { scale: 0 })

                    .to(
                        "#group-1 path",
                        {
                            delay: isFirstLoad ? 2.5 : 0.5,
                            duration: 1.5,
                            scale: 1,
                            ease: "power3.inOut",
                        },
                        "start"
                    )
                    .to(
                        "#group-2-color path",
                        {
                            fill: "#FF6500",
                            stagger: 0.1,
                            ease: "none",
                            duration: 0.1,
                        },
                        "<+=0.8"
                    );
            },
        },
    ],
    transitions: [
        {
            sync: true,
            name: "opacity-transition",
            leave(data) {
                lenis.stop();
                gsap.set(data.current.container.querySelector(".transition-layer"), { opacity: 1 });

                return gsap.to(data.current.container, {
                    //autoAlpha: 0,
                    duration: 1.4,
                    ease: "power4.inOut",
                    onComplete: () => {
                        data.current.container.style.display = "none";
                    },
                });
            },
            enter(data) {
                setTimeout(() => {
                    document.querySelector("html").classList.remove("transitioning");
                }, 1500);

                gsap.set(data.next.container, { position: "fixed", zIndex: "9", inset: "0", display: "block" });

                let typeSplit = new SplitType(data.next.container.querySelectorAll("[text-split]"), {
                    types: "words, chars",
                    tagName: "span",
                });

                gsap.from(data.next.container.querySelectorAll("[anim-1] .char"), {
                    delay: 0.8,
                    opacity: 0,
                    duration: 0.15,
                    ease: "power1.out",
                    stagger: { amount: 0.6 },
                });

                gsap.from(data.next.container.querySelectorAll("[anim-fade]"), {
                    delay: 1.2,
                    opacity: 0,
                    duration: 0.6,
                });
                // gsap.from(data.next.container.querySelectorAll("[anim-fade-2]"), {
                //     delay: 1.5,
                //     opacity: 0,
                //     duration: 0.1,
                // });

                // add another return here
                return {
                    timeout: setTimeout(() => {
                        $(".main-nav").removeClass("nav-change");
                        window.scrollTo(0, 0);
                    }, 1000),
                    timeout: setTimeout(() => {
                        var htmlElement = document.documentElement;
                        if (htmlElement) {
                            htmlElement.removeAttribute("data-theme");
                        }
                    }, 1000),

                    animation: gsap.from(data.next.container, {
                        // Clip path reveal
                        clipPath: "inset(100% 0% 0% 0%)",
                        delay: 0.2,
                        duration: 1.2,
                        ease: "power4.out",
                        onComplete: () => {
                            window.scrollTo(0, 0);
                            data.next.container.style.display = "block";
                            gsap.set(data.next.container, { clearProps: "all" }); // Remove position: "fixed"
                            setTimeout(() => {
                                lenis.start();
                                //ScrollTrigger.refresh();
                            }, 50);
                        },
                    }),
                };
            },
        },
    ],
});
}

// Start Barba initialization after page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initBarba, 500);
    });
} else {
    setTimeout(initBarba, 500);
}