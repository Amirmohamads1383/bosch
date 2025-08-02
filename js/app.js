const counters = document.querySelectorAll(".counter");
const backToTop = document.querySelector(".back-to-top");

/* Back To Top */
window.addEventListener("scroll", () => {
    const scrollAmount = window.scrollY;
    if(scrollAmount < 500){
        backToTop.classList.add("hidden-back-to-top");
    }else{
        backToTop.classList.remove("hidden-back-to-top");
    }
})

/* Counter */
document.addEventListener("DOMContentLoaded", function () {
    counters.forEach(function (counter) {
        var target = parseInt(counter.getAttribute("data-target"));
        var current = 0;
        var step = Math.ceil(target / 100);
        var speed = 10;
        var hasCounted = false;

        const updateCounter = () => {
            if (current < target) {
                current += step;
                if (current > target) current = target;
                counter.innerText = current;
                setTimeout(updateCounter, speed);
            }
        }

        var observer = new IntersectionObserver(function (entries, observer) {
            var entry = entries[0];
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                updateCounter();
                observer.unobserve(counter);
            }
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
});