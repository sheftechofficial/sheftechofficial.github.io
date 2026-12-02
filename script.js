/* Sheftechofficial - site scripts.
   One file for the whole website. Each block below only runs on pages that contain its elements. */

/* ===== 1. Phone menu (all pages) ===== */
(function () {
  var b = document.getElementById("navbtn"),
    m = document.getElementById("navmenu");
  if (!b || !m) return;
  function set(o) {
    m.classList.toggle("open", o);
    b.setAttribute("aria-expanded", o);
    b.setAttribute("aria-label", o ? "Close menu" : "Open menu");
  }
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    set(!m.classList.contains("open"));
  });
  var a = document.getElementById("navacc"),
    s = document.getElementById("navsub");
  a.addEventListener("click", function () {
    var o = !s.classList.contains("open");
    s.classList.toggle("open", o);
    a.setAttribute("aria-expanded", o);
  });
  m.addEventListener("click", function (e) {
    if (e.target.closest("a")) set(false);
  });
  document.addEventListener("click", function (e) {
    if (!m.contains(e.target) && !b.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) set(false);
  });
})();

/* ===== 2. WhatsApp chat button and chat window (all pages). Change the WhatsApp number on the line  var WA= ===== */
(function () {
  /* WhatsApp number in international format, digits only (no + or spaces). Change this one line if the number changes. */
  var WA = "2348154611819";
  var $ = function (i) {
      return document.getElementById(i);
    },
    b = $("waBtn"),
    p = $("waPanel");
  if (!b || !p) return;
  function set(o) {
    p.classList.toggle("on", o);
    b.setAttribute("aria-expanded", o);
    if (o)
      setTimeout(function () {
        $("waN").focus();
      }, 50);
  }
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    set(!p.classList.contains("on"));
  });
  $("waX").addEventListener("click", function () {
    set(false);
  });
  document.addEventListener("click", function (e) {
    if (
      p.classList.contains("on") &&
      !p.contains(e.target) &&
      !b.contains(e.target)
    )
      set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  $("waD").addEventListener("input", function () {
    $("waC").textContent = $("waD").value.length;
  });
  $("waForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var g = function (i) {
      return $(i).value.trim();
    };
    var t =
      "Hello Sheftechofficial, I would like to make an enquiry.\n\nName: " +
      g("waN") +
      "\nEmail: " +
      g("waE");
    if (g("waP")) t += "\nPhone: " + g("waP");
    if (g("waS")) t += "\nService: " + g("waS");
    if (g("waB")) t += "\nBudget: " + g("waB");
    t += "\n\nProject Details:\n" + g("waD");
    window.open(
      "https://wa.me/" + WA + "?text=" + encodeURIComponent(t),
      "_blank",
      "noopener",
    );
    set(false);
  });
})();

/* ===== 3. Contact page: message form ===== */
(function () {
  if (!document.getElementById("f")) return;
  var d = document.getElementById("d"),
    c = document.getElementById("c");
  d.addEventListener("input", function () {
    c.textContent = d.value.length;
  });
  document.getElementById("f").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var v = function (i) {
      return document.getElementById(i).value;
    };
    var body =
      "Name: " +
      v("n") +
      "\nEmail: " +
      v("e") +
      "\nPhone: " +
      v("p") +
      "\nService: " +
      v("s") +
      "\nBudget: " +
      v("b") +
      "\n\n" +
      v("d");
    document.getElementById("ok").style.display = "block";
    window.location.href =
      "mailto:Sheftechofficial@gmail.com?subject=" +
      encodeURIComponent("Website enquiry from " + v("n")) +
      "&body=" +
      encodeURIComponent(body);
  });
})();

/* ===== 4. Service pages: "Get Started" request pop-up ===== */
(function () {
  if (!document.getElementById("mp")) return;
  (function () {
    var $ = function (i) {
        return document.getElementById(i);
      },
      md = $("md");
    function open(l) {
      $("mp").value = l;
      $("mk").style.display = "none";
      md.classList.add("on");
      document.body.style.overflow = "hidden";
      $("mn").focus();
    }
    function close() {
      md.classList.remove("on");
      document.body.style.overflow = "";
    }
    document.querySelectorAll("[data-pkg]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        open(a.getAttribute("data-pkg"));
      });
    });
    $("mx").onclick = close;
    $("mcl").onclick = close;
    md.addEventListener("click", function (e) {
      if (e.target === md) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    $("mr").addEventListener("input", function () {
      $("mc").textContent = $("mr").value.length;
    });
    $("mf").addEventListener("submit", function (e) {
      e.preventDefault();
      var g = function (i) {
        return $(i).value;
      };
      var body =
        "Package: " +
        g("mp") +
        "\nName: " +
        g("mn") +
        "\nEmail: " +
        g("me") +
        "\nPhone: " +
        g("mh") +
        "\nBusiness/Niche: " +
        g("mb") +
        "\n\nAdditional requirements:\n" +
        g("mr");
      $("mk").style.display = "block";
      window.location.href =
        "mailto:Sheftechofficial@gmail.com?subject=" +
        encodeURIComponent("New request: " + g("mp") + " - " + g("mn")) +
        "&body=" +
        encodeURIComponent(body);
    });
  })();
})();

/* ===== 5. Mentorship page: booking pop-up ===== */
(function () {
  if (!document.getElementById("mg")) return;
  (function () {
    var $ = function (i) {
        return document.getElementById(i);
      },
      md = $("md");
    function open() {
      $("mk").style.display = "none";
      md.classList.add("on");
      document.body.style.overflow = "hidden";
      $("mn").focus();
    }
    function close() {
      md.classList.remove("on");
      document.body.style.overflow = "";
    }
    document.querySelectorAll("[data-book]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        open();
      });
    });
    $("mx").onclick = close;
    $("mcl").onclick = close;
    md.addEventListener("click", function (e) {
      if (e.target === md) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    $("mg").addEventListener("input", function () {
      $("mc").textContent = $("mg").value.length;
    });
    $("mf").addEventListener("submit", function (e) {
      e.preventDefault();
      var g = function (i) {
        return $(i).value;
      };
      var body =
        "Package: 1-on-1 Mentorship Session - $297.00\nName: " +
        g("mn") +
        "\nEmail: " +
        g("me") +
        "\nPhone: " +
        g("mh") +
        "\nBusiness status: " +
        g("ms") +
        "\nExperience level: " +
        g("mx2") +
        "\n\nGoals & challenges:\n" +
        g("mg");
      $("mk").style.display = "block";
      window.location.href =
        "mailto:Sheftechofficial@gmail.com?subject=" +
        encodeURIComponent("Mentorship booking: " + g("mn")) +
        "&body=" +
        encodeURIComponent(body);
    });
  })();
})();

/* ===== 6. Home page: partner logos scrolling marquee ===== */
(function () {
  var t = document.getElementById("mtk");
  if (!t) return;
  var kids = Array.prototype.slice.call(t.children);
  function build() {
    while (t.children.length > kids.length) t.removeChild(t.lastChild);
    var s =
      getComputedStyle(t.parentNode.parentNode).getPropertyValue("--s") || 1;
    var setW = 0;
    kids.forEach(function (k) {
      setW += k.getBoundingClientRect().width;
    });
    var g = 90 * parseFloat(s || 1);
    setW += g * kids.length;
    var sets = Math.max(1, Math.ceil(window.innerWidth / setW));
    var total = sets * 2;
    for (var i = 1; i < total; i++) {
      kids.forEach(function (k) {
        var c = k.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        c.alt = "";
        t.appendChild(c);
      });
    }
  }
  if (document.readyState === "complete") build();
  else window.addEventListener("load", build);
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(build, 250);
  });
})();

/* ===== 7. Portfolio page: category filter buttons ===== */
(function () {
  if (!document.querySelector(".ch")) return;
  (function () {
    var bs = document.querySelectorAll(".ch"),
      cs = document.querySelectorAll(".pf");
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f");
        bs.forEach(function (x) {
          x.classList.toggle("on", x === b);
        });
        cs.forEach(function (c) {
          var show =
            f === "all" ||
            (" " + c.getAttribute("data-c") + " ").indexOf(" " + f + " ") > -1;
          c.hidden = !show;
        });
      });
    });
  })();
})();

/* ===== 8. Portfolio page: enlarge picture ===== */
(function () {
  var m = document.getElementById("zm"),
    i = document.getElementById("zi");
  if (!m) return;
  function open(s, a) {
    i.src = s;
    i.alt = a || "";
    m.classList.add("on");
    document.body.style.overflow = "hidden";
  }
  function close() {
    m.classList.remove("on");
    document.body.style.overflow = "";
    i.removeAttribute("src");
  }
  document.querySelectorAll("img[data-full]").forEach(function (p) {
    function go() {
      open(p.getAttribute("data-full"), p.alt);
    }
    p.addEventListener("click", go);
    p.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
  document.getElementById("zx").addEventListener("click", close);
  m.addEventListener("click", function (e) {
    if (e.target === m) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
})();
