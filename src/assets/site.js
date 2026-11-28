(function () {
  // Mobile menu
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });
  }

  // Project filters
  var chips = document.querySelectorAll(".chip[data-filter]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.classList.toggle("on", c === chip); });
      document.querySelectorAll(".fitem").forEach(function (el) {
        el.hidden = !(f === "all" || el.getAttribute("data-cat") === f);
      });
    });
  });

  // Contact form
  var form = document.getElementById("contact-form");
  if (!form) return;
  var topic = new URLSearchParams(location.search).get("topic");
  if (topic) {
    var sel = form.querySelector("select[name=topic]");
    Array.prototype.forEach.call(sel.options, function (o) { if (o.text === topic) sel.value = o.text; });
  }
  var status = form.querySelector(".form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    if (data.get("botcheck")) return;
    var key = form.getAttribute("data-key");
    if (!key) {
      // No form service set up yet: open the visitor's email app instead
      var body = "Name: " + data.get("name") + "\nOrganisation: " + (data.get("organisation") || "") +
        "\nEmail: " + data.get("email") + "\nPhone: " + (data.get("phone") || "") +
        "\nInterested in: " + data.get("topic") + "\n\n" + data.get("message");
      location.href = "mailto:" + form.getAttribute("data-email") +
        "?subject=" + encodeURIComponent("Website enquiry: " + data.get("topic")) +
        "&body=" + encodeURIComponent(body);
      status.textContent = "Your email app should open with your message. If it doesn't, email us directly.";
      return;
    }
    status.textContent = "Sending...";
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(data))
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res.success) { form.reset(); status.textContent = "Thank you. Your message has been sent and we will reply soon."; }
        else { status.textContent = "Sorry, the message could not be sent. Please email us directly."; }
      })
      .catch(function () { status.textContent = "Sorry, the message could not be sent. Please email us directly."; });
  });
})();
