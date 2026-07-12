const music = document.getElementById("music");
const hearts = document.getElementById("hearts");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const radios = document.querySelectorAll('input[name="schedule"]');
const selectedRadioText = document.getElementById("selectedText");
const scheduleNextBtn = document.getElementById("scheduleNextBtn");

const cards = document.querySelectorAll(".date-card");
const dateNextBtn = document.getElementById("dateNextBtn");
const summary = document.getElementById("chosenDate");
let selectedCard = null;

const restart = document.getElementById("restart");

const message = document.getElementById("message");
const page1 = document.getElementsByClassName("page")[0];
const page2 = document.getElementsByClassName("page")[1];
const page3 = document.getElementsByClassName("page")[2];
const page4 = document.getElementsByClassName("page")[3];

let size = 18;
let i = 0;

const texts = [
    "Are you sure?",
    "Really?",
    "Think again!",
    "Please?",
    "Last chance!",
    "You can't escape 😂"
];
const datePlan = {

    schedule:"",
    title:"",
    place:"",
    description:""

};

music.pause();

yesBtn.onclick = () => {

    message.innerHTML = "YAY!! ❤️ I knew you'd say yes!";

    const duration = 1500;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 6,
            angle: 60,
            spread: 60,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 6,
            angle: 120,
            spread: 60,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();

	music.play();
	document.body.classList.remove("grayscale");
	noBtn.style.display = "none";

    setTimeout(() => {
    	showPage("page2");
    }, 2000);
};

noBtn.onclick = () => {
    size += 8;
    yesBtn.style.fontSize = size + "px";
	noBtn.innerText = texts[i % texts.length];
    i++;
	const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
};

function showPage(id){

    document
        .querySelectorAll(".page")
        .forEach(page => page.classList.add("hidden"));

    document
        .getElementById(id)
        .classList.remove("hidden");

    if (id === "page1") {
		hearts.classList.add("hidden");
		document.body.classList.add("grayscale");
	} else {
		hearts.classList.remove("hidden");
	}
}
showPage("page1");

radios.forEach(radio => {

    radio.addEventListener("change", () => {

        selectedRadioText.innerHTML =
            "Perfect! <strong>" + radio.value + "</strong> sounds great! 😊";

        scheduleNextBtn.disabled = false;

    });

});

scheduleNextBtn.onclick = () => {
	const selected =
		document.querySelector('input[name="schedule"]:checked').value;
    
	datePlan.schedule = selected;
	
	document.getElementById("scheduleText").innerHTML =
		`We'll meet on <b>${datePlan.schedule}</b>. Now let's decide what we'll do!`;
	showPage("page3");
};



cards.forEach(card => {
    card.addEventListener("click", () => {
        if(selectedCard)
            selectedCard.classList.remove("selected");

        card.classList.add("selected");
        selectedCard = card;

		datePlan.title = card.dataset.title;
		datePlan.place = card.dataset.place;
	    datePlan.description = card.dataset.desc;

        summary.innerHTML = `
        📅 <b>${datePlan.schedule}</b><br><br>
        ❤️ <b>${datePlan.title}</b><br>
        📍 ${datePlan.place}<br><br>
        "${datePlan.description}"
        `;

        dateNextBtn.disabled = false;
    });
});

dateNextBtn.onclick = () => {
	confetti({
		particleCount:200,
		spread:120,
		origin:{y:.6}
	});
	document.getElementById("schedule").innerHTML =
	`📅 <b>When:</b> ${datePlan.schedule}`;

	document.getElementById("date").innerHTML =
	`❤️ <b>Date Type:</b> ${datePlan.title}`;

	document.getElementById("place").innerHTML =
	`📍 <b>Location:</b> ${datePlan.place}`;
	
	showPage("page4");
};

restart.onclick = () => {
	message.innerHTML = "Will you go on a date with me? ❤️";
	size = 18;
	yesBtn.style.fontSize = size + "px";
	noBtn.style.fontSize = size + "px";

	scheduleNextBtn.disabled = true;
	radios.forEach(radio => radio.checked = false);
	selectedRadioText.innerHTML = "";
	
	selectedCard = null;
	cards.forEach(card => {
		card.classList.remove("selected");
	});
	summary.innerHTML = "No date selected yet.";
	dateNextBtn.disabled = true;

	datePlan.schedule = "";
	datePlan.title = "";
	datePlan.place = "";
	datePlan.description = "";

	music.pause();
	music.currentTime = 0;
	noBtn.style.display = "inline";

    showPage("page1");
}
