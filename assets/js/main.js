/* Hiển thị nội dung từ content.js. Thường không cần sửa tệp này. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function icon(name) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "i");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#i-" + name);
    svg.appendChild(use);
    return svg;
  }
  function setText(sel, value) { $$(sel).forEach(function (n) { n.textContent = value; }); }
  function setHref(sel, value) { $$(sel).forEach(function (n) { n.setAttribute("href", value); }); }

  // Thông tin chung
  var c = S.contact;
  setText("[data-brand-name]", S.brand.name);
  setText("[data-brand-short]", S.brand.shortName);
  setText("[data-brand-team]", S.brand.team);
  setText("[data-hero-eyebrow]", S.hero.eyebrow);
  setText("[data-hero-lead]", S.hero.lead);
  setText("[data-address]", c.address);
  setText("[data-zalo-number]", c.zaloNumber);
  setText("[data-year]", String(new Date().getFullYear()));
  setHref("[data-zalo]", c.zaloLink);
  setHref("[data-messenger]", c.messengerLink);
  setHref("[data-fanpage]", c.fanpageLink);
  setHref("[data-maps]", c.mapsLink);
  $$("[data-map-embed]").forEach(function (f) { f.src = c.mapsEmbed; });
  $$("[data-phone]").forEach(function (a) {
    if (c.phoneLink) { a.href = c.phoneLink; a.hidden = false; }
  });
  // Zalo mở trong tab mới trên máy tính
  $$("[data-zalo]").forEach(function (a) { a.target = "_blank"; a.rel = "noopener"; });

  // Số liệu trang đầu
  var stats = $("[data-hero-stats]");
  S.hero.stats.forEach(function (s) {
    stats.appendChild(el("li", {}, [el("strong", { text: s.value }), el("span", { text: s.label })]));
  });

  // Khóa học
  var courses = $("[data-courses]");
  S.courses.forEach(function (k) {
    var levels = null;
    if (k.levels && k.levels.length) {
      levels = el("ul", { class: "levels", "aria-label": "Các lớp theo trình độ" },
        k.levels.map(function (l) { return el("li", { text: l }); }));
    }
    courses.appendChild(el("article", { class: "course-card" + (k.featured ? " featured" : "") }, [
      el("span", { class: "course-tag", text: k.tag }),
      el("h3", { text: k.title }),
      el("p", { text: k.text }),
      levels,
      el("a", { class: "course-cta", href: c.zaloLink, target: "_blank", rel: "noopener", text: "Tư vấn khóa này →" }),
    ]));
  });

  // Điểm nổi bật
  var hl = $("[data-highlights]");
  S.highlights.forEach(function (h) {
    hl.appendChild(el("div", { class: "highlight" }, [
      el("div", { class: "icon" }, [icon(h.icon)]),
      el("h3", { text: h.title }),
      el("p", { text: h.text }),
    ]));
  });

  // Giáo viên
  var tg = $("[data-teachers]");
  S.teachers.forEach(function (t) {
    var btn = el("button", { class: "teacher-more", type: "button", text: "Xem hồ sơ →" });
    btn.addEventListener("click", function () { openProfile(t); });
    tg.appendChild(el("article", { class: "teacher" }, [
      el("div", { class: "teacher-photo" }, [
        el("img", { src: t.portrait, alt: t.name, width: "480", height: "750", loading: "lazy", decoding: "async" }),
        el("span", { class: "teacher-score", text: "IELTS " + t.ielts }),
      ]),
      el("div", { class: "teacher-body" }, [
        el("h3", { text: t.name }),
        el("ul", {}, t.bio.map(function (b) { return el("li", { text: b }); })),
        t.profile ? btn : null,
      ]),
    ]));
  });

  // Các bước đăng ký
  var steps = $("[data-steps]");
  S.steps.forEach(function (s) {
    steps.appendChild(el("li", {}, [el("strong", { text: s.title }), el("span", { text: s.text })]));
  });

  // Xem hồ sơ (lightbox)
  var lb = $("#lightbox");
  var lbImg = $("img", lb);
  function openProfile(t) {
    if (!lb || typeof lb.showModal !== "function") { window.open(t.profile, "_blank"); return; }
    lbImg.src = t.profile;
    lbImg.alt = "Hồ sơ " + t.name + ", IELTS " + t.ielts;
    lb.showModal();
  }
  if (lb) {
    $(".lightbox-close", lb).addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  }

  // Menu điện thoại
  var toggle = $(".nav-toggle");
  var nav = $("#nav");
  function setNav(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  }
  toggle.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
})();
