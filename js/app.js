/* الصفحة الرئيسية: عرض الأبحاث + البحث + التصفية */
(function () {
  var papers = window.PAPERS || [];
  var params = new URLSearchParams(location.search);
  var qEl = document.getElementById("q");
  var catEl = document.getElementById("cat");
  var yearEl = document.getElementById("year");
  var list = document.getElementById("list");
  var count = document.getElementById("count");
  var title = document.getElementById("listTitle");

  var startCat = CATEGORIES[params.get("cat")] ? params.get("cat") : "";
  buildNav(startCat);

  catEl.innerHTML = '<option value="">كل المجالات</option>' +
    Object.keys(CATEGORIES).map(function (id) {
      return '<option value="' + id + '">' + esc(CATEGORIES[id].ar) + " (" + esc(CATEGORIES[id].en) + ")</option>";
    }).join("");

  var years = papers.map(function (p) { return p.year; })
    .filter(function (y, i, a) { return a.indexOf(y) === i; })
    .sort(function (a, b) { return b - a; });
  yearEl.innerHTML = '<option value="">كل السنوات</option>' +
    years.map(function (y) { return "<option>" + y + "</option>"; }).join("");

  catEl.value = startCat;
  qEl.value = params.get("q") || "";

  function render() {
    var words = norm(qEl.value).split(/\s+/).filter(Boolean);
    var cat = catEl.value, year = yearEl.value;

    var found = papers.filter(function (p) {
      if (cat && p.category !== cat) return false;
      if (year && String(p.year) !== year) return false;
      var hay = norm([p.title, p.titleEn, (p.authors || []).join(" "),
        (p.keywords || []).join(" "), p.summary].join(" "));
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    }).sort(function (a, b) { return b.year - a.year; });

    var filtering = words.length || cat || year;
    title.textContent = filtering ? "نتائج البحث" : "أحدث الأبحاث";
    count.textContent = found.length + " بحث";

    if (!found.length) {
      list.innerHTML = '<p class="empty">لا توجد أبحاث مطابقة. جرّب كلمة أخرى أو امسح الفلاتر.</p>';
      return;
    }
    list.innerHTML = found.map(function (p) {
      var c = CATEGORIES[p.category] || { ar: "", en: "", color: "#888" };
      return '<a class="row" href="paper.html?id=' + encodeURIComponent(p.id) + '" style="--c:' + c.color + '">' +
        '<div class="yr">' + esc(p.year) + "</div><div>" +
        '<div class="catname">' + esc(c.ar) + ' <span class="en" dir="ltr">' + esc(c.en) + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<div class="en title-en" dir="ltr">' + esc(p.titleEn) + "</div>" +
        '<p class="authors">' + esc((p.authors || []).join("، ")) + "</p>" +
        "</div></a>";
    }).join("");
  }

  qEl.addEventListener("input", render);
  catEl.addEventListener("change", render);
  yearEl.addEventListener("change", render);
  document.getElementById("clear").addEventListener("click", function () {
    qEl.value = ""; catEl.value = ""; yearEl.value = "";
    render(); qEl.focus();
  });
  render();
})();
