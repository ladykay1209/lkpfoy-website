document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("countdownContainer");

    if (!container || typeof events === "undefined") return;

    let timer = null;

    function startCountdown() {

        let nearestDate = null;
        let nearestEvent = null;

        const now = new Date();

        for (const date in events) {

            const eventDate = new Date(date);
            const diff = eventDate - now;

            // Only show events within the next 7 days
            if (diff > 0 && diff <= 7 * 24 * 60 * 60 * 1000) {

                if (nearestDate === null || eventDate < nearestDate) {
                    nearestDate = eventDate;
                    nearestEvent = events[date];
                }

            }
        }

        if (!nearestDate) {
            container.style.display = "none";
            return;
        }

        container.style.display = "block";

        document.getElementById("eventTitle").textContent =
            nearestEvent.title;

        document.getElementById("eventInfo").innerHTML =
            nearestDate.toLocaleDateString("en-ZA", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }) +
            "<br>" +
            nearestEvent.venue;

        function updateCountdown() {

            const distance = nearestDate - new Date();

            if (distance <= 0) {

                clearInterval(timer);

                container.style.display = "none";

                startCountdown(); // Automatically find the next event

                return;
            }

            document.getElementById("days").textContent =
                String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");

            document.getElementById("hours").textContent =
                String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");

            document.getElementById("minutes").textContent =
                String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");

            document.getElementById("seconds").textContent =
                String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");
        }

        updateCountdown();

        timer = setInterval(updateCountdown, 1000);
    }

    startCountdown();

});
