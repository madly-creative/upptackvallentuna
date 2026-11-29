/* "Lägg till evenemang" (/lagg-till-evenemang.html). Skickar till /.netlify/functions/event-submit,
   som mejlar inlämningen till info@ för granskning. Inget publiceras automatiskt.
   Umami via ut.js: action submit_event {item: kategori}, action event_submit_error {item: felkod}. */
(function () {
  "use strict";
  var ENDPOINT = "/.netlify/functions/event-submit";
  var loaded = Date.now();
  var MSG = {
    invalid: "Något fält behöver fyllas i eller rättas. Det är markerat ovan.",
    fail: "Det gick inte att skicka just nu. Prova igen om en stund, eller mejla info@upptackvallentuna.se.",
    network: "Ingen kontakt med servern. Kolla uppkopplingen och prova igen.",
  };
  var NAMES = {
    title: "namn", host: "arrangör", cat: "slags evenemang", description: "beskrivning (minst 20 tecken)",
    date: "datum (i dag eller senare)", start: "starttid", endDate: "sista dag", end: "sluttid",
    venue: "plats", url: "länk (börja med https://)", email: "e-post", open: "öppet för alla", permission: "att det får synas",
  };

  function act(type, item) {
    try { if (window.ut) window.ut.action(type, item); } catch (e) {}
  }

  function stockholmToday() {
    try { return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  function init() {
    var form = document.getElementById("addEventForm");
    var done = document.getElementById("addEventDone");
    if (!form || !done) return;
    var status = form.querySelector(".add-ev-status");
    var date = form.elements.date, endDate = form.elements.endDate;
    var today = stockholmToday();
    date.min = today;
    endDate.min = today;
    date.addEventListener("change", function () {
      endDate.min = date.value || today;
      if (endDate.value && endDate.value < date.value) endDate.value = "";
    });

    function clearMarks() {
      var bad = form.querySelectorAll("[aria-invalid]");
      for (var i = 0; i < bad.length; i++) bad[i].removeAttribute("aria-invalid");
    }
    function mark(names) {
      clearMarks();
      var first = null;
      names.forEach(function (n) {
        var el = form.elements[n];
        if (!el) return;
        el.setAttribute("aria-invalid", "true");
        if (!first) first = el;
      });
      if (first) { first.scrollIntoView({ block: "center", behavior: "smooth" }); first.focus({ preventScroll: true }); }
      var list = names.map(function (n) { return NAMES[n] || n; }).join(", ");
      status.textContent = MSG.invalid + (list ? " (" + list + ")" : "");
      form.setAttribute("data-state", "error");
    }
    function localCheck() {
      var bad = [];
      var els = form.querySelectorAll("input[name], select[name], textarea[name]");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.name === "website") continue;
        if (!el.checkValidity()) bad.push(el.name);
      }
      if (endDate.value && date.value && endDate.value < date.value) bad.push("endDate");
      return bad;
    }
    function payload() {
      var f = form.elements, o = { t: Date.now() - loaded };
      ["title", "host", "cat", "description", "date", "start", "endDate", "end", "venue", "address", "price", "url", "email", "website"].forEach(function (k) {
        o[k] = f[k] ? f[k].value : "";
      });
      ["kids", "open", "permission"].forEach(function (k) { o[k] = !!(f[k] && f[k].checked); });
      return o;
    }

    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid") && e.target.checkValidity()) e.target.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.getAttribute("data-state") === "sending") return;
      var bad = localCheck();
      if (bad.length) { mark(bad); act("event_submit_error", "invalid"); return; }
      clearMarks();
      var data = payload();
      form.setAttribute("data-state", "sending");
      status.textContent = "Skickar …";
      fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok && res.d.ok) {
            act("submit_event", data.cat);
            form.hidden = true;
            form.removeAttribute("data-state");
            status.textContent = "";
            done.hidden = false;
            done.focus();
            done.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
          if (res.d.error === "invalid" && res.d.fields) { mark(res.d.fields); act("event_submit_error", "invalid"); return; }
          form.setAttribute("data-state", "error");
          status.textContent = MSG.fail;
          act("event_submit_error", res.d.error || "fail");
        })
        .catch(function () {
          form.setAttribute("data-state", "error");
          status.textContent = MSG.network;
          act("event_submit_error", "network");
        });
    });

    // Samma arrangör lägger ofta in flera tillfällen: behåll vem, var och e-post.
    var KEEP = ["host", "venue", "address", "email"];
    document.getElementById("addEventAgain").addEventListener("click", function () {
      var kept = KEEP.map(function (k) { return form.elements[k].value; });
      form.reset();
      KEEP.forEach(function (k, i) { form.elements[k].value = kept[i]; });
      date.min = today;
      loaded = Date.now();
      done.hidden = true;
      form.hidden = false;
      form.elements.title.focus();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
