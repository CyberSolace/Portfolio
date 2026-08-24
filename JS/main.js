/* =========================================================
   PORTFOLIO JAVASCRIPT
========================================================= */


/* =========================================================
   DARK / LIGHT MODE
========================================================= */

const themeToggle =
    document.getElementById("themeToggle");


/* Gespeichertes Theme laden */

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "light") {

    document.body.classList.add(
        "light-mode"
    );

}


/* Theme wechseln */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "light-mode"
            );


            const isLight =
                document.body.classList.contains(
                    "light-mode"
                );


            localStorage.setItem(
                "theme",
                isLight
                    ? "light"
                    : "dark"
            );

        }
    );

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const revealElements =
            document.querySelectorAll(
                "main section, " +
                ".project-card, " +
                ".skill-card, " +
                ".code-card, " +
                ".contact-card, " +
                ".featured-project-card"
            );


        revealElements.forEach(
            (element, index) => {

                element.classList.add(
                    "reveal"
                );


                if (
                    element.classList.contains(
                        "project-card"
                    )
                ) {

                    const delay =
                        (index % 4) + 1;

                    element.classList.add(
                        `reveal-delay-${delay}`
                    );

                }

            }
        );


        if (
            "IntersectionObserver"
            in window
        ) {

            const revealObserver =
                new IntersectionObserver(
                    (entries) => {

                        entries.forEach(
                            (entry) => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target.classList.add(
                                        "visible"
                                    );


                                    revealObserver.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold: 0.15
                    }
                );


            revealElements.forEach(
                (element) => {

                    revealObserver.observe(
                        element
                    );

                }
            );

        }
        else {

            revealElements.forEach(
                (element) => {

                    element.classList.add(
                        "visible"
                    );

                }
            );

        }

    }
);


/* =========================================================
   PROJECT FILTER
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const filterButtons =
            document.querySelectorAll(
                ".filter-btn"
            );


        const projectCards =
            document.querySelectorAll(
                ".project-card"
            );


        if (
            filterButtons.length === 0 ||
            projectCards.length === 0
        ) {

            return;

        }


        filterButtons.forEach(
            (button) => {

                button.addEventListener(
                    "click",
                    () => {

                        const filter =
                            button.dataset.filter;


                        /* ACTIVE BUTTON */

                        filterButtons.forEach(
                            (item) => {

                                item.classList.remove(
                                    "active"
                                );

                            }
                        );


                        button.classList.add(
                            "active"
                        );


                        /* FILTER PROJECTS */

                        projectCards.forEach(
                            (card) => {

                                const category =
                                    card.dataset.category;


                                const shouldShow =
                                    filter === "all" ||
                                    category === filter;


                                if (
                                    shouldShow
                                ) {

                                    card.classList.remove(
                                        "filter-hidden"
                                    );


                                    card.classList.remove(
                                        "filter-show"
                                    );


                                    void card.offsetWidth;


                                    card.classList.add(
                                        "filter-show"
                                    );

                                }
                                else {

                                    card.classList.remove(
                                        "filter-show"
                                    );


                                    card.classList.add(
                                        "filter-hidden"
                                    );

                                }

                            }
                        );

                    }
                );

            }
        );

    }
);


/* =========================================================
   IMAGE LIGHTBOX
========================================================= */

const galleryItems =
    document.querySelectorAll(
        ".gallery-item"
    );


const imageLightbox =
    document.getElementById(
        "imageLightbox"
    );


const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );


const lightboxClose =
    document.getElementById(
        "lightboxClose"
    );


if (
    galleryItems.length > 0 &&
    imageLightbox &&
    lightboxImage &&
    lightboxClose
) {


    /* OPEN IMAGE */

    galleryItems.forEach(
        (item) => {

            item.addEventListener(
                "click",
                () => {

                    const imageName =
                        item.dataset.image;


                    lightboxImage.src =
                        `../Images/${imageName}`;


                    imageLightbox.classList.add(
                        "active"
                    );


                    imageLightbox.setAttribute(
                        "aria-hidden",
                        "false"
                    );


                    document.body.style.overflow =
                        "hidden";

                }
            );

        }
    );


    /* CLOSE */

    function closeLightbox() {

        imageLightbox.classList.remove(
            "active"
        );


        imageLightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.style.overflow =
            "";


        setTimeout(
            () => {

                lightboxImage.src = "";

            },
            300
        );

    }


    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );


    /* CLICK OUTSIDE */

    imageLightbox.addEventListener(
        "click",
        (event) => {

            if (
                event.target === imageLightbox
            ) {

                closeLightbox();

            }

        }
    );


    /* ESCAPE */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                imageLightbox.classList.contains(
                    "active"
                )
            ) {

                closeLightbox();

            }

        }
    );

}