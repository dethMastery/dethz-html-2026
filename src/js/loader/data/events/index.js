(() => {
  const element = document.querySelector("#user-events");

  let tempElement = "";

  if (Events.length > 0) {
    tempElement = Events.map((e) => {
      return `<a href="/events/contents/?id=${e.slug}" class="event-container" aria-label="${e.title}">
  <div class="banner" style="background-image: url(${e.root}/${e.images[e.thumbnail_id]});"></div>
  <div class="event-content">
    <h3 class="title">${e.title}</h3>
    <p class="desp">${e.description}</p>
  </div>
</a>`;
    });
  } else {
    tempElement += `
      <p>No events found</p>
    `;
  }

  const container = `<div class="events-container">${tempElement}</div>`;
  element.innerHTML = "<h2>Events</h2>" + container;
})();
