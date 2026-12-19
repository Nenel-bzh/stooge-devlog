// Devlog menu: site title, previous/next issue and an Archive dropdown, built from /issues.json so that
// older pages always list the newest issues without being rebuilt.
(function () {
  var nav = document.getElementById("devlog-nav");
  if (!nav) return;
  var here = (location.pathname.match(/\/(\d{4}-W\d{2})\/?/) || [])[1];
  fetch("/issues.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var items = data.issues || [];           // newest first
      var i = items.findIndex(function (x) { return x.week === here; });
      var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
      var link = function (it, label) {
        return '<a href="/' + it.week + '/">' + label + '</a>';
      };
      var older = i >= 0 && i + 1 < items.length ? items[i + 1] : null;
      var newer = i > 0 ? items[i - 1] : null;
      var list = items.map(function (it) {
        var cur = it.week === here ? ' aria-current="page"' : "";
        return '<li><a href="/' + it.week + '/"' + cur + '><b>Issue ' + it.number + '</b> ' + esc(it.title) +
               ' <span>' + esc(it.dates) + '</span></a></li>';
      }).join("");
      nav.innerHTML =
        '<a class="nav-home" href="/">' + esc(data.title || "Devlog") + '</a>' +
        '<span class="nav-links">' +
        (older ? link(older, "← Previous") : "") +
        (newer ? link(newer, "Next →") : "") +
        '<details class="nav-archive"><summary>Archive</summary><ul>' + list +
        '</ul><a class="nav-all" href="/archive/">All issues</a></details></span>';
    })
    .catch(function () { /* the static links in the page still work */ });
})();
