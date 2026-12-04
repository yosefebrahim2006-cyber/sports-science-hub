/* دوال مشتركة بين الصفحات */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* توحيد النص العربي للبحث: يشيل التشكيل ويوحّد الألف والتاء المربوطة والياء */
function norm(t) {
  return String(t || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
}

/* زر إظهار/إخفاء المصطلحات الإنجليزية */
function setupLang() {
  var btn = document.getElementById("langBtn");
  var on = true;
  try { on = localStorage.getItem("showEn") !== "0"; } catch (e) {}
  function apply() {
    document.body.classList.toggle("hide-en", !on);
    btn.textContent = on ? "إخفاء الإنجليزية" : "إظهار الإنجليزية";
    btn.setAttribute("aria-pressed", String(on));
  }
  btn.addEventListener("click", function () {
    on = !on;
    try { localStorage.setItem("showEn", on ? "1" : "0"); } catch (e) {}
    apply();
  });
  apply();
}

/* شريط المجالات */
function buildNav(active) {
  var html = '<div class="wrap"><a href="index.html"' + (active ? "" : ' class="on"') + ">كل الأبحاث</a>";
  Object.keys(CATEGORIES).forEach(function (id) {
    var c = CATEGORIES[id];
    html += '<a href="index.html?cat=' + id + '"' + (active === id ? ' class="on"' : "") +
      ' style="--c:' + c.color + '"><i></i>' + esc(c.ar) +
      ' <span class="en" dir="ltr">' + esc(c.en) + "</span></a>";
  });
  document.getElementById("catNav").innerHTML = html + "</div>";
}

setupLang();
