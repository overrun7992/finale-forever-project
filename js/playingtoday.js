// hellllllo

const searchEl = document.getElementById("bandsearch");
const playsParent = document.getElementById("plays");

searchEl.addEventListener("change", (e) => {
	for (const bp of playsParent.querySelectorAll(".bandplay")) {
		const bandName = bp.querySelector(".left h2").innerText;
		if (!bandName.toLowerCase().includes(searchEl.value))
			bp.classList.add("hidden");
		else
			bp.classList.remove("hidden");
	}
});
