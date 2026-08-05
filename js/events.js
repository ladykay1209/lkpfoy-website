const events = {
    "2026-07-15T18:00:00": {
        title: "Youth Prayer Service",
        venue: "LKP Presbytery Hall"
    },

    "2026-07-21T18:00:00": {
        title: "Tester",
        venue: "?"
    },

    "2026-08-01T09:00:00": {
        title: "Senate Meeting",
        venue: "Mamelodi Congregation"
    },

    "2026-08-09T10:00:00": {
        title: "Women's Day Celebration",
        venue: "Pretoria Central"
    }
};

function startCountdown(){

    const container=document.getElementById("countdownContainer");

    const title=document.getElementById("eventTitle");

    const info=document.getElementById("eventInfo");

    const now=new Date();

    let nextDate=null;
    let nextEvent=null;

    for(const date in events){

        const eventDate=new Date(date);

        if(eventDate>now){

            if(nextDate===null || eventDate<nextDate){

                nextDate=eventDate;
                nextEvent=events[date];

            }

        }

    }

    if(nextDate===null){

        container.style.display="none";
        return;

    }

    container.style.display="block";

    title.innerHTML=nextEvent.title;

    info.innerHTML=
        nextDate.toLocaleDateString("en-ZA",{
            weekday:"long",
            day:"numeric",
            month:"long",
            year:"numeric"
        })+
        "<br>"+nextEvent.venue;

    function updateCountdown(){

        const now=new Date();

        const distance=nextDate-now;

        if(distance<=0){

            location.reload();
            return;

        }

        const days=Math.floor(distance/(1000*60*60*24));

        const hours=Math.floor(
            (distance%(1000*60*60*24))/(1000*60*60)
        );

        const minutes=Math.floor(
            (distance%(1000*60*60))/(1000*60)
        );

        const seconds=Math.floor(
            (distance%(1000*60))/1000
        );

        document.getElementById("days").innerHTML=
            String(days).padStart(2,"0");

        document.getElementById("hours").innerHTML=
            String(hours).padStart(2,"0");

        document.getElementById("minutes").innerHTML=
            String(minutes).padStart(2,"0");

        document.getElementById("seconds").innerHTML=
            String(seconds).padStart(2,"0");

    }

    updateCountdown();

    setInterval(updateCountdown,1000);

}

startCountdown();
