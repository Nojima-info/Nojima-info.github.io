(function () {
  var performers = ["すべて", "昭生", "裕史", "健児", "透也", "悠生", "瑠玖"];
  var types = ["すべて", "アニメ", "OVA", "アニメ映画", "吹き替え（ドラマ）", "吹き替え（映画）", "ラジオ"];
  var state = { performers: [], types: [], tags: [], openId: null, summary: null };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function linkify(s) {
    return esc(s).replace(/https?:\/\/[^\s）)]+/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>";
    });
  }
  var tagOrder = [
    "役名あり", "役名なし", "主演作", "一人多役",
    "小学生", "中学生", "高校生", "大学生", "兄", "弟", "既婚者", "父親",
    "実在人物", "人外", "故人", "生死不明", "方言", "R-15＋",
    "昭生さん出演作", "健児さん出演作", "透也さん出演作",
    "ジュンギさん出演作", "ジンさん出演作", "ドンウォンさん出演作",
    "ARIA", "イナズマ", "うたわれるもの", "シャナ", "プリキュア",
    "ポケモン", "ラーゼフォン", "ロックマンエグゼ", "ロミジュリ", "1950"
  ];
  function allTags() {
    var set = {};
    worksData.forEach(function (w) { (w.tags || []).forEach(function (t) { set[t] = true; }); });
    var ordered = tagOrder.filter(function (t) { return set[t]; });
    Object.keys(set).forEach(function (t) { if (ordered.indexOf(t) === -1) ordered.push(t); });
    return ordered;
  }
  function chips(elId, items, current, onClick, labelFn) {
    var el = document.getElementById(elId);
    el.innerHTML = "";
    items.forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "data-chip" + (current === v ? " active" : "");
      b.textContent = labelFn ? labelFn(v) : v;
      b.addEventListener("click", function () { onClick(v); });
      el.appendChild(b);
    });
  }
  function matches(w) {
    if (state.performers.length) {
      var ps = [w.performer].concat(w.coPerformers || []);
      var hit = state.performers.some(function (p) { return ps.indexOf(p) !== -1; });
      if (!hit) return false;
    }
    if (state.types.length && state.types.indexOf(w.type) === -1) return false;
    for (var i = 0; i < state.tags.length; i++) { if ((w.tags || []).indexOf(state.tags[i]) === -1) return false; }
    return true;
  }
  function detailHtml(w) {
    var h = '<div class="work-detail"><h3 data-close="1">' + esc(w.title) + "</h3>";
    if (w.totalLabel) h += '<p class="work-total">' + esc(w.totalLabel) + "</p>";
    h += '<dl class="work-info">';
    var seriesRows = (w.infoExtra || []).filter(function (r) { return /^第.+シリーズ/.test(r.label); });
    if (w.year) h += "<dt>" + esc(w.yearLabel || "放送開始年") + "</dt><dd>" + esc(w.year) + "年</dd>";
    if (seriesRows.length) {
      var ageLines = seriesRows.map(function (r) {
        var m = r.value.match(/(\d+歳)/);
        return r.label + "・" + (m ? m[1] : "");
      });
      h += "<dt>" + esc(w.ageLabel || "放送当時の年齢") + '</dt><dd class="work-role">' + esc(ageLines.join("\n")) + "</dd>";
    } else if (w.age) {
      h += "<dt>" + esc(w.ageLabel || "放送当時の年齢") + "</dt><dd>" + esc(w.age) + "</dd>";
    }
    if (w.role) {
      var roleText = w.role;
      if (roleText.indexOf("、") !== -1 && roleText.length > 14) {
        var parts = roleText.split("、");
        var lines = [], cur = "";
        parts.forEach(function (p, i) {
          var seg = p + (i < parts.length - 1 ? "、" : "");
          if (cur && (cur + seg).length > 12) { lines.push(cur); cur = seg; }
          else cur += seg;
        });
        if (cur) lines.push(cur);
        roleText = lines.join("\n");
      }
      h += "<dt>" + esc((w.roleLabel || "役名").replace(/[（(]敬称略[）)]/g, "")) + '</dt><dd class="work-role">' + esc(roleText) + "</dd>";
    }
    var notes = [];
    (w.infoExtra || []).forEach(function (r) {
      if (/^第.+シリーズ/.test(r.label)) {
        /* シリーズ行は年齢欄にまとめて表示 */
      } else if (/注記/.test(r.label) || (!r.label && /^※/.test(r.value))) {
        if (r.value && !/^※\d?$/.test(r.value)) notes.push(r.value);
      } else {
        h += "<dt>" + esc(r.label) + "</dt><dd>" + esc(r.value) + "</dd>";
      }
    });
    h += "</dl>";
    if (notes.length) {
      h += '<div class="work-notes">' + notes.map(esc).join("<br>") + "</div>";
    }
    if (w.tags && w.tags.length) {
      h += '<div class="work-tags">' + w.tags.map(function (t) { return '<span class="work-tag">' + esc(t) + "</span>"; }).join("") + "</div>";
    }
    if (w.characterIntro) {
      var intro = w.characterIntro;
      var archived = /アーカイブ/.test(intro);
      var cited = /公式サイト[①②]?より引用/.test(intro);
      intro = intro
        .replace(/^キャラクター紹介\s*\/\s*/gm, "")
        .replace(/\n?\(公式サイト[①②]?より引用\)\s*※\s*アーカイブです/g, "")
        .replace(/\n?\(公式サイト[①②]?より引用\)/g, "")
        .replace(/\n*※\s*この公式サイトはアーカイブです/g, "")
        .replace(/\n+$/, "");
      if (cited) intro += "\n(公式サイトより引用" + (archived ? "・アーカイブ" : "") + ")";
      h += '<h4 class="work-section-title">キャラクター紹介</h4><div class="episode-body">' + esc(intro) + "</div>";
    }
    h += '<h4 class="work-section-title">各話詳細</h4>';
    if (w.otherText) {
      h += '<div class="episode-body">' + esc(w.otherText) + "</div>";
    }
    (w.episodes || []).forEach(function (e) {
      if (e.heading) {
        h += '<details class="episode"><summary>' + esc(e.heading) + '</summary><div class="episode-body">' + esc(e.text) + '</div><button type="button" class="episode-close-button">閉じる</button></details>';
      } else {
        h += '<div class="episode-body">' + esc(e.text) + "</div>";
      }
    });
    h += '<h4 class="work-section-title">レビュー</h4>';
    h += '<div class="review-placeholder">レビューの投稿機能は準備中です。</div>';
    h += '<button type="button" class="work-close-button" data-close="1">閉じる</button>';
    h += "</div>";
    return h;
  }
  function render() {
    chips("performerChips", performers, null, function (v) {
      if (v === "すべて") state.performers = [];
      else {
        var i = state.performers.indexOf(v);
        if (i === -1) state.performers.push(v); else state.performers.splice(i, 1);
      }
      render();
    }, function (v) { return v === "すべて" ? v : v + "さん"; });
    document.querySelectorAll("#performerChips .data-chip").forEach(function (b) {
      var v = b.textContent.replace(/さん$/, "");
      if ((v === "すべて" && !state.performers.length) || state.performers.indexOf(v) !== -1) b.classList.add("active");
    });
    chips("typeChips", types, null, function (v) {
      if (v === "すべて") state.types = [];
      else {
        var i = state.types.indexOf(v);
        if (i === -1) state.types.push(v); else state.types.splice(i, 1);
      }
      render();
    });
    document.querySelectorAll("#typeChips .data-chip").forEach(function (b) {
      if ((b.textContent === "すべて" && !state.types.length) || state.types.indexOf(b.textContent) !== -1) b.classList.add("active");
    });
    chips("tagChips", allTags(), null, function (v) {
      var i = state.tags.indexOf(v);
      if (i === -1) state.tags.push(v); else state.tags.splice(i, 1);
      render();
    });
    document.querySelectorAll("#tagChips .data-chip").forEach(function (b) {
      if (state.tags.indexOf(b.textContent) !== -1) b.classList.add("active");
    });
    var list = worksData.filter(matches);
    document.getElementById("dataCount").textContent = "全" + worksData.length + "作品中 " + list.length + "件を表示";
    var el = document.getElementById("worksList");
    el.innerHTML = "";
    list.forEach(function (w) {
      if (state.openId === w.id) {
        var d = document.createElement("div");
        d.innerHTML = detailHtml(w);
        d.querySelectorAll("[data-close]").forEach(function (btn) {
          btn.addEventListener("click", function () { state.openId = null; render(); });
        });
        d.querySelectorAll(".episode-close-button").forEach(function (btn) {
          btn.addEventListener("click", function () { btn.closest("details").open = false; });
        });
        el.appendChild(d.firstChild);
      } else {
        var c = document.createElement("div");
        c.className = "work-card";
        c.innerHTML = "<h3>" + esc(w.title) + '</h3><div class="work-meta">'
          + esc(w.year ? w.year + "年" : "") + "／" + esc(w.type)
          + "</div>"
          + (w.tags && w.tags.length ? '<div class="work-tags">' + w.tags.map(function (t) { return '<span class="work-tag">' + esc(t) + "</span>"; }).join("") + "</div>" : "");
        c.addEventListener("click", function () { state.openId = w.id; render(); });
        el.appendChild(c);
      }
    });
    if (!list.length) el.innerHTML = "<p>該当する作品がありません。</p>";
    var sb = document.getElementById("summaryButtons");
    sb.innerHTML = "";
    summariesData.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = state.summary === i ? "active" : "";
      b.textContent = s.title;
      b.addEventListener("click", function () { state.summary = (state.summary === i ? null : i); render(); });
      sb.appendChild(b);
    });
    var sbody = document.getElementById("summaryBody");
    if (state.summary != null) {
      sbody.innerHTML = '<div class="summary-body">' + linkify(summariesData[state.summary].body) + "</div>";
    } else {
      sbody.innerHTML = "";
    }
  }
  var searchToggle = document.querySelector("#data-search-toggle");
  var searchPanel = document.querySelector("#data-search-panel");
  var searchToggleIcon = document.querySelector("#data-search-toggle-icon");
  searchToggle.addEventListener("click", function () {
    var isOpen = searchPanel.hidden;
    searchPanel.hidden = !isOpen;
    searchToggle.setAttribute("aria-expanded", String(isOpen));
    searchToggleIcon.textContent = isOpen ? "－" : "＋";
  });
  render();
})();
