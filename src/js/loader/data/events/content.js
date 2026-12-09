let certStatus = 0;
(() => {
  const slug = new URLSearchParams(window.location.search).get("id");
  const element = document.querySelector("#user-events-contents");

  const contentFilter = Events.filter((e) => e.slug == slug);

  if (contentFilter.length !== 1) {
    element.innerHTML = "<center><h1>No content found</h1></center>";
    return;
  }

  const currentContent = contentFilter[0];
  document.title = `${currentContent.short_title !== "" ? currentContent.short_title : currentContent.title} | Events | Suphakit P.`;

  // Banner
  let dateLine = ``;
  const fromDate = new Date(Number(currentContent.date.from));

  if (
    currentContent.date.to !== currentContent.date.from &&
    currentContent.date.to !== ""
  ) {
    const toDate = new Date(Number(currentContent.date.to));

    if (toDate.getMonth() === fromDate.getMonth()) {
      dateLine = `${fromDate.getDate()} - ${toDate.getDate()}/${fromDate.getMonth() + 1}/${fromDate.getFullYear()}`;
    } else {
      dateLine = `${fromDate.getDate()}/${fromDate.getMonth() + 1}/${fromDate.getFullYear()} - ${toDate.getDate()}/${toDate.getMonth() + 1}/${toDate.getFullYear()}`;
    }
  } else {
    dateLine = `${fromDate.getDate()}/${fromDate.getMonth() + 1}/${fromDate.getFullYear()}`;
  }

  const banner = `<div class="top-banner" style="background: url(${currentContent.root}/${currentContent.images[currentContent.thumbnail_id]});">
  <div class="overlay">
    <h1>${currentContent.title}</h1>
    <p>Date: ${dateLine}</p>
  </div>
</div>`;

  // Contents Container
  let content = ``;

  // Certificate
  if (currentContent.certs !== "") {
    let button = `<div class="certs">
  <button id="cert-btn" type="button">
    Show Certificate
  </button>
</div>

`;

    content += button;

    document.querySelector("#certs-contents").innerHTML =
      `<div id="certs-bg" class="hidden"></div>
<div id="certs-modal" class="hidden">
  <div class="controller">
    <button id="close-modal">&#10006;</button>
  </div>
  <hr>
  <div class="certificate-image" style="background: url(${currentContent.certs});"></div>
</div>`;

    certStatus = 1;
  }

  // Content
  // Description
  const desp = `<p class="content">${currentContent.content}</p>`;
  content += desp;

  // Image
  const images = currentContent.images
    .map((i) => {
      return `<img src="${currentContent.root}/${i}" alt="${i}">`;
    })
    .join("");

  content += `<div class="image-container">
  ${images}
</div>`;

  const container = `${banner}<div class="content-container">${content}</div>`;

  element.innerHTML = container;

  if (certStatus === 1) {
    document.querySelector("#cert-btn").addEventListener("click", (e) => {
      e.preventDefault();

      document.querySelector("#certs-modal").classList.remove("hidden");
      document.querySelector("#certs-bg").classList.remove("hidden");
    });

    const closeModal = (e) => {
      e.preventDefault();

      document.querySelector("#certs-modal").classList.add("hidden");
      document.querySelector("#certs-bg").classList.add("hidden");
    };

    document.querySelector("#certs-bg").addEventListener("click", closeModal);

    document
      .querySelector("#close-modal")
      .addEventListener("click", closeModal);
  }
})();
