(function () {
  const tabs = document.querySelectorAll(".tabs button[data-sec]");
  const title = document.getElementById("sec-title");

  function show(sec) {
    if (!document.getElementById("sec-" + sec)) sec = "plan";
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.sec === sec)));
    document.querySelectorAll(".section").forEach((s) => {
      const on = s.id === "sec-" + sec;
      s.classList.toggle("active", on);
      if (on) title.textContent = s.dataset.title;
    });
    const url = new URL(location.href);
    url.searchParams.set("section", sec);
    history.replaceState(null, "", url);
  }

  tabs.forEach((t) => t.addEventListener("click", () => { show(t.dataset.sec); window.scrollTo(0, 0); }));
  show(new URLSearchParams(location.search).get("section") || "plan");
})();

window.printPart = function (btn) {
  document.body.classList.add("print-one");
  btn.closest(".ws-part").classList.add("print-me");
  window.print();
};
window.addEventListener("afterprint", () => {
  document.body.classList.remove("print-one");
  document.querySelectorAll(".print-me").forEach((p) => p.classList.remove("print-me"));
});
