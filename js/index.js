// hi again

const tform = document.querySelector(".contactform");

tform.addEventListener("submit", (e) => {
	e.preventDefault();
	if (tform.querySelector("#name").value === "") {
		alert("Please input a name!");
		return;
	}
	// if (!tform.querySelector("#contact").value.includes("+")) {
	// 	alert("Please input a correct phone number!");
	// 	return;
	// }
	if (tform.querySelector("#message").value === "") {
		alert("Please input a message!");
		return;
	}
	if (tform.querySelector("#message").value.length < 5) {
		alert("Please input a longer message!");
		return;
	}
	alert("this was truly a Contact us");
});

function easeInOutCubic(x) {
	return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function easeInOutSine(x) {
	return -(Math.cos(Math.PI * x) - 1) / 2;
}
for (const prs of document.querySelectorAll(".person")) {
	// prs.addEventListener("onmouseover", () => div.classList.add("foo"));
	// prs.addEventListener("onmouseout", () => div.classList.remove("foo"));
	prs.addEventListener("mousemove", (e) => {
		e.stopPropagation();
		var rect = e.target.getBoundingClientRect();
		var x = e.clientX - rect.left;
		var y = e.clientY - rect.top;
		var width = e.target.getBoundingClientRect().width;
		const factor = x / width;
		const factorSmoothed = easeInOutSine(factor);
		const factorTwoSided = (factorSmoothed - 0.5) * 2;
		prs.style.transform = `translateX(${factorTwoSided * 10}px)`;
	});
}
