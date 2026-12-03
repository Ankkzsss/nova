// Fills links and text from config.js.
(function () {
  var c = window.NOVA_SITE || {};
  var isMail = /^[^@\s]+@[^@\s]+$/.test(c.supportContact || "");

  document.querySelectorAll("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (k === "store") a.href = c.storeUrl;
    else if (k === "download") a.href = c.downloadUrl;
    else if (k === "support") a.href = isMail ? "mailto:" + c.supportContact : c.supportContact;
  });
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = c[el.getAttribute("data-text")];
    if (v) el.textContent = v;
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // screenshot tabs on the home page
  var tabs = document.querySelectorAll(".shots-tabs button");
  var img = document.getElementById("shot");
  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("on"); t.setAttribute("aria-selected", "false"); });
      b.classList.add("on");
      b.setAttribute("aria-selected", "true");
      img.src = "assets/img/" + b.getAttribute("data-shot") + ".png";
      img.alt = b.textContent + " page of NOVA";
    });
  });
})();
