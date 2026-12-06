(() => {
  const element = document.querySelector("#user-works");

  const cardList = works
    .map((work) => {
      const lang =
        work.lang != ""
          ? work.lang
              .split(",")
              .map((lang) => `<p class="tech-stack-item">${lang}</p>`)
              .join("")
          : "";

      return `<a class="work-container" target="_blank" href="${work.link}"><h3 class="name">${work.name}</h3><p class="desp">${work.desp}</p><div class="lang-container">${lang}</div></a>`;
    })
    .join("");

  const container = `<div class="works-container">${cardList}</div>`;

  element.innerHTML = "<h2>Works</h2>" + container;
})();
