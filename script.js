// Add a toggle to each card. If JavaScript is off, all the text stays visible.
document.querySelectorAll(".project").forEach((card, index) => {
  const details = card.querySelector(".details");
  if (!details) return;

  const button = document.createElement("button");
  button.type = "button";
  details.id = "details-" + index;
  button.setAttribute("aria-controls", details.id);

  function showDetails(open) {
    details.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Less detail −" : "More details +";
  }

  showDetails(false);
  button.addEventListener("click", () => showDetails(details.hidden));
  details.after(button);
});
