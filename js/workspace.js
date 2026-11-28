console.log("practice/lab 11");

const countEl = document.getElementById("count");
document.getElementById("inc").addEventListener("click", function () {
	countEl.textContent = `${Number(countEl.textContent) + 1}`;
});

const searchT = document.getElementById("search");
const mainT = document.getElementById("notelist");

let notes = [];

function save() {
	localStorage.setItem("datah", JSON.stringify(notes));
}
async function load() {
	const res = await fetch("./data.json");
	if (!res.ok) throw new Error("HTTP " + res.status);
	const items = await res.json();
	try {
		notes = JSON.parse(localStorage.getItem("datah"));
		if (!notes) notes = items;
	} catch (e) {
		notes = items;
	}
	if (notes === []) notes = items;
}

function fillList(list) {
	mainT.innerHTML = "";
	for (let i = 0; i < list.length; i++) {
		const v = list[i];
		
		const cont = document.createElement("div");
		cont.classList.add("note");
		cont.addEventListener("click", () => { notes[i].value = !notes[i].value; fillList(notes); });

		const e = document.createElement("p");
		e.innerText = `${v["name"]} - ${v["value"] ? "Done!" : "WIP"}`;
		cont.appendChild(e);

		const b = document.createElement("button");
		b.innerText = "Delete";
		b.addEventListener("click", () => { notes.splice(i, 1); fillList(notes); });
		cont.appendChild(b);

		mainT.appendChild(cont);
	}
	save();
}

document.getElementById("submit").addEventListener("click", () => {
	const query = searchT.value.trim();
	if (!query) return;
	notes.push({ name: query, value: false });
	fillList(notes);
	searchT.value = "";
	searchT.focus();
});

load().then(() => { fillList(notes); });

const setlist = document.getElementById("setlist");
async function loadSetlist() {
	const res = await fetch("./current_setlist.json");
	if (!res.ok) throw new Error("HTTP " + res.status);
	const items = await res.json();
	for (const item of items) {
		const sli = document.createElement("li");
		sli.innerText = item;
		setlist.appendChild(sli);
	}
}
loadSetlist();

