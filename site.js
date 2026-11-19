/* Funzioni comuni a tutte le pagine: dark mode, menu attivo, liste da data.js */

/* ---------- dark mode (ricordata tra le pagine) ---------- */
function darkMode() {
  var on = document.body.classList.toggle("dark-mode");
  var btn = document.getElementById("btn");
  if (btn) btn.innerText = on ? "Light mode" : "Dark mode";
  try { localStorage.setItem("dark", on ? "1" : "0"); } catch (e) {}
}

/* ---------- liste ---------- */
function boldMe(s) { return s.replace("Pisciotta, F.", '<span class="me">Pisciotta, F.</span>'); }

function extraLinks(p) {
  var out = "";
  if (p.doi)  out += ' DOI: <a href="https://doi.org/' + p.doi + '" target="_blank">' + p.doi + "</a>";
  if (p.oa)   out += ' <span class="oa">open access</span>';
  if (p.note) out += ' <span class="note">' + p.note + "</span>";
  var l = (p.links || []).slice();
  if (p.pdf) l.unshift(["PDF", p.pdf]);
  if (l.length) out += ' <span class="lk">(' + l.map(function (x) {
    return '<a href="' + x[1] + '" target="_blank">' + x[0] + "</a>"; }).join(", ") + ")</span>";
  return out;
}

function pubItem(p) {
  return "<li>" + boldMe(p.authors) + " " + p.year + ". " + p.title + (p.venue ? " " + p.venue : "") + extraLinks(p) + "</li>";
}
function talkItem(t) {
  return "<li>" + boldMe(t.authors) + " " + t.year + ". " + t.title + " Presented at " + t.event + ", " + t.date + ". " + t.place + "." + extraLinks(t) + "</li>";
}

/* data = PUBLICATIONS o PRESENTATIONS; item = pubItem o talkItem */
function renderList(id, data, item, counts) {
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = Object.keys(data).map(function (sec) {
    return '<div class="section">' + sec + (counts ? ' <span class="count">' + data[sec].length + "</span>" : "") + "</div>" +
           '<ul class="papers">' + data[sec].map(item).join("") + "</ul>";
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  try { if (localStorage.getItem("dark") === "1") darkMode(); } catch (e) {}

  /* evidenzia la pagina corrente nel menu */
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.parentNode.classList.add("active");
  });

  if (typeof PUBLICATIONS !== "undefined") {
    renderList("publist", PUBLICATIONS, pubItem, true);
    renderList("cv-publist", PUBLICATIONS, pubItem, false);
  }
  if (typeof PRESENTATIONS !== "undefined") {
    renderList("talklist", PRESENTATIONS, talkItem, true);
    renderList("cv-talklist", PRESENTATIONS, talkItem, false);
  }
});
