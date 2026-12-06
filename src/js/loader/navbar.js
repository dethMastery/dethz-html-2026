const navMenu = [
  {
    id: 0,
    title: "Works",
    target: "/works",
  },
  {
    id: 1,
    title: "Events",
    target: "/events",
  },
];

const navElement = document.querySelector("#navbar");

const pathname =
  window.location.pathname !== "/"
    ? window.location.pathname.slice(-1) === "/"
      ? window.location.pathname.slice(0, -1)
      : window.location.pathname
    : "/";

console.log(pathname);

const navItem = () => {
  const template = (data) => {
    return `<a href="${pathname === data.target ? "#" : data.target}" class="${pathname === data.target ? "active" : ""}">
  ${data.title}
</a>`;
  };

  return navMenu.map((item) => template(item)).join("");
};

const navContent = `<div class="nav-contiainer">
  <div class="left">
    <a href="${pathname === "/" ? "#" : "/"}">
      <div class="icon-home"></div>
    </a>
  </div>
  <div class="right">
    ${navItem()}
  </div>
</div>`;

navElement.innerHTML = navContent;
