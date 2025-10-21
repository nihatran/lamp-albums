import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

document.addEventListener("DOMContentLoaded", () => {
    const albumImagesContainer = document.querySelector(".album-images");
    const albumImages = document.querySelectorAll(".album-images .img");
    const nameElements = document.querySelectorAll(".album-names .name");
    const nameHeadings = document.querySelectorAll(".album-names .name h1");

    nameHeadings.forEach((heading) => {
        const split = new SplitText(heading, {type: "chars"});
        split.chars.forEach((char) => {
            char.classList.add("letter");
        });
    });

    const defaultLetters = nameElements[0].querySelectorAll(".letter");
    gsap.set(defaultLetters, {y: "100%"});

    if (window.innerWidth > 900) {
        albumImages.forEach((img, index) => {
            const correspondingName = nameElements[index + 1];
            const letters = correspondingName.querySelectorAll(".letter");

            img.addEventListener("mouseenter", () => {
                gsap.to(img, {
                    width: 200,
                    height: 200,
                    duration: 0.5,
                    ease: "power4.out",
                });

                gsap.to(letters, {
                    y: "-100%",
                    ease: "power4.out",
                    duration: 0.75,
                    stagger: {
                        each: 0.025,
                        from: "center"
                    }
                })
            });

            img.addEventListener("mouseleave", () => {
                gsap.to(img, {
                    width: 150,
                    height: 150,
                    duration: 0.5,
                    ease: "power4.out"
                });

                gsap.to(letters, {
                    y: "0%",
                    ease: "power4.out",
                    duration: 0.75,
                    stagger: {
                        each: 0.025,
                        from: "center",
                    }
                })
            })

            albumImagesContainer.addEventListener("mouseenter", () => {
                gsap.to(defaultLetters, {
                    y: "0%",
                    ease: "power4.out",
                    duration: 0.75,
                    stagger: {
                        each: 0.025,
                        from: "center",
                    }
                })
            })

            albumImagesContainer.addEventListener("mouseleave", () => {
                gsap.to(defaultLetters, {
                    y: "100%",
                    ease: "power4.out",
                    duration: 0.75,
                    stagger: {
                        each: 0.025,
                        from: "center",
                    }
                })
            })
        })
    }
});