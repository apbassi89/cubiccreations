document.getElementById("show-games").addEventListener("click", function () {
	var games = document.getElementById("games");
	games.hidden = !games.hidden;
	this.setAttribute("aria-expanded", String(!games.hidden));
});
