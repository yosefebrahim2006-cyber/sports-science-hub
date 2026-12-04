/* صفحة البحث المستقلة: paper.html?id=... */
(function () {
  var id = new URLSearchParams(location.search).get("id");
  var p = (window.PAPERS || []).filter(function (x) { return x.id === id; })[0];
  var box = document.getElementById("paper");

  if (!p) {
    buildNav("");
    box.innerHTML = '<p class="empty">البحث غير موجود. <a href="index.html">الرجوع لكل الأبحاث</a></p>';
    return;
  }

  var c = CATEGORIES[p.category] || { ar: "", en: "", color: "#888" };
  buildNav(p.category);
  document.title = p.title + " | Sports Science Research Hub";

  function link(s) {
    if (!s) return null;
    if (/^https?:\/\//i.test(s)) return s;
    if (/^10\.\d{4,9}\//.test(s)) return "https://doi.org/" + s;
    return null;
  }
  var url = link(p.source);
  var sourceHtml = url
    ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.source) + "</a>"
    : '<span class="muted">لا يوجد رابط بعد.</span>';

  box.innerHTML =
    '<article class="paper" style="--c:' + c.color + '">' +
    '<p class="back"><a href="index.html">الرجوع لكل الأبحاث</a></p>' +
    (p.sample ? '<p class="sample-note">هذه بيانات تجريبية لاختبار شكل الموقع، وليست بحثًا حقيقيًا.</p>' : "") +
    '<div class="catname">' + esc(c.ar) + ' <span class="en" dir="ltr">' + esc(c.en) + "</span></div>" +
    "<h1>" + esc(p.title) + "</h1>" +
    '<div class="en title-en" dir="ltr">' + esc(p.titleEn) + "</div>" +
    '<dl class="facts">' +
    "<div><dt>المؤلفون</dt><dd>" + esc((p.authors || []).join("، ")) + "</dd></div>" +
    "<div><dt>سنة النشر</dt><dd>" + esc(p.year) + "</dd></div>" +
    "</dl>" +
    "<h2>ملخص مبسط</h2><p>" + esc(p.summary) + "</p>" +
    "<h2>أهم النتائج</h2><ul>" +
    (p.findings || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
    '<h2>التطبيق العملي للمدرب</h2><div class="apply">' + esc(p.application) + "</div>" +
    "<h2>المصدر الأصلي</h2><p dir=\"auto\">" + sourceHtml + "</p>" +
    ((p.keywords || []).length
      ? '<p class="tags">' + p.keywords.map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("") + "</p>"
      : "") +
    "</article>";
})();
