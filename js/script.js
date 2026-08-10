<script>
document.addEventListener('DOMContentLoaded', function () {

    const container = document.getElementById('countdownContainer');

    // 👉 ADD YOUR EVENTS HERE (format: YYYY-MM-DD)
    const events = {
        "2026-09-10": "Youth Conference",
        "2026-08-25": "Presbytery Gathering"
    };

    function getNearestEvent() {
        const now = new Date();
        let nearestDate = null;
        let nearestEvent = null;

        for (const date in events) {
            const eventDate = new Date(date);
            const diff = eventDate - now;

            if (diff > 0 && diff <= (30 * 24 * 60 * 60 * 1000)) {
                if (!nearestDate || eventDate < nearestDate) {
                    nearestDate = eventDate;
                    nearestEvent = events[date];
                }
            }
        }

        return { nearestDate, nearestEvent };
    }

    function startCountdown() {
        const { nearestDate, nearestEvent } = getNearestEvent();

        if (!nearestDate) {
            container.style.display = "none";
            return;
        }

        container.style.display = "block";

        function updateCountdown() {
            const now = new Date();
            const diff = nearestDate - now;

            if (diff <= 0) {
                container.innerHTML = "<div id='countdownBox'>Event is happening now!</div>";
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            container.innerHTML = `
                <div id="countdownBox">
                    ⏳ <span>${nearestEvent}</span> starts in 
                    ${days}d ${hours}h ${minutes}m ${seconds}s
                </div>
            `;
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    startCountdown();
});
</script>
