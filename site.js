// Fills links and text from config.js.
(function () {
  var c = window.NOVA_SITE || {};
  var isMail = /^[^@\s]+@[^@\s]+$/.test(c.supportContact || "");

  function off(a, text) {
    a.removeAttribute("href");
    a.classList.add("disabled");
    a.setAttribute("aria-disabled", "true");
    if (text) a.textContent = text;
  }

  document.querySelectorAll("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    if (k === "store") {
      if (c.storeUrl) a.href = c.storeUrl;
      else off(a, "Coming soon");
    }
    else if (k === "download") a.href = c.downloadUrl;
    else if (k === "tweaks-download") a.href = c.tweaksDownloadUrl;
    else if (k === "tweaks-store") {
      if (c.tweaksStoreUrl) a.href = c.tweaksStoreUrl;
      else off(a, "Coming soon");
    }
    else if (k === "support") {
      if (c.supportContact) a.href = isMail ? "mailto:" + c.supportContact : c.supportContact;
      else if (a.closest("footer")) a.hidden = true;
      else off(a);
    }
  });
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = c[el.getAttribute("data-text")];
    if (v) el.textContent = v;
  });
  if (!c.storeUrl) document.querySelectorAll("[data-show='no-store']").forEach(function (el) { el.hidden = false; });
  if (!c.tweaksStoreUrl) document.querySelectorAll("[data-show='no-tweaks-store']").forEach(function (el) { el.hidden = false; });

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
