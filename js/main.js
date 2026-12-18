(function () {
  var cfg = window.KLOONER || {};
  var $ = function (s) { return document.querySelector(s); };

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  // Año en el pie
  $("#year").textContent = new Date().getFullYear();

  // Menú móvil
  var toggle = $(".nav-toggle");
  var menu = $("#menu");
  toggle.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // Plataformas
  var names = {
    spotify: "Spotify", youtube: "YouTube", instagram: "Instagram",
    soundcloud: "SoundCloud", tiktok: "TikTok", bandcamp: "Bandcamp"
  };
  var social = cfg.social || {};
  var platforms = $("#platforms");
  var footerSocial = $("#footer-social");
  Object.keys(names).forEach(function (key) {
    var url = social[key];
    if (!url) return;
    var a = el("a", { href: url, target: "_blank", rel: "noopener" }, names[key]);
    a.className = "chip";
    platforms.appendChild(a);
    footerSocial.appendChild(el("a", { href: url, target: "_blank", rel: "noopener" }, names[key]));
  });

  // Reproductores
  var area = $("#player-area");
  var hasMusic = false;

  function iframe(src, title, cls) {
    var f = el("iframe", {
      src: src, title: title, loading: "lazy",
      allow: "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture",
      allowfullscreen: ""
    });
    var wrap = el("div");
    wrap.className = "player " + (cls || "");
    wrap.appendChild(f);
    area.appendChild(wrap);
    hasMusic = true;
  }

  if (cfg.spotifyEmbed) {
    var m = cfg.spotifyEmbed.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|artist|playlist)\/([A-Za-z0-9]+)/);
    if (m) iframe("https://open.spotify.com/embed/" + m[1] + "/" + m[2] + "?theme=0", "Klooner en Spotify", "player-spotify");
  }

  (cfg.youtubeVideos || []).forEach(function (v) {
    var id = (v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/) || [])[1] || v;
    if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
      iframe("https://www.youtube-nocookie.com/embed/" + id, "Vídeo de Klooner en YouTube", "player-video");
    }
  });

  (cfg.soundcloudTracks || []).forEach(function (u) {
    iframe("https://w.soundcloud.com/player/?url=" + encodeURIComponent(u) + "&color=%23ff5a36&visual=true", "Klooner en SoundCloud", "player-soundcloud");
  });

  if (!hasMusic) $("#music-empty").hidden = false;

  // Contacto
  var actions = $("#contact-actions");
  if (cfg.email) {
    var mail = el("a", { href: "mailto:" + cfg.email + "?subject=" + encodeURIComponent("Proyecto con Klooner") }, cfg.email);
    mail.className = "btn btn-big";
    actions.appendChild(mail);
  }
  if (cfg.phone) {
    var digits = cfg.phone.replace(/\D/g, "");
    if (digits.length === 9) digits = "34" + digits;
    var wa = cfg.whatsapp
      ? el("a", { href: "https://wa.me/" + digits, target: "_blank", rel: "noopener" }, "WhatsApp")
      : el("a", { href: "tel:+" + digits }, "Llamar");
    wa.className = "btn btn-ghost btn-big";
    actions.appendChild(wa);
  }

  // Aparición suave al hacer scroll
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section .container").forEach(function (s) {
      s.classList.add("reveal");
      io.observe(s);
    });
  }
})();
