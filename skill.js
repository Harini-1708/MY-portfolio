function toggleSkill(element) {
  const percent = element.getAttribute("data-percent");
  const bar = element.querySelector(".progress-bar");
  const container = element.querySelector(".progress-container");
  const label = element.querySelector(".skill-percent-text");

  if (container.style.display === "block") {
    container.style.display = "none";
    bar.style.width = "0";
    label.innerText = "";
  } else {
    container.style.display = "block";
    label.innerText = percent;
    setTimeout(() => {
      bar.style.width = percent;
    }, 100);
  }
}
