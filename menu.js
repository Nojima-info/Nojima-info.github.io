const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");
if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });
}
const pageTopButton = document.querySelector("#page-top-button");
if(pageTopButton){
  pageTopButton.addEventListener("click",() => {
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
}

// サイトについて（インフォメーションボタン＋ダイアログ）を全ページ共通で表示する
const siteHeader = document.querySelector("header");
const siteHeaderTitle = siteHeader ? siteHeader.querySelector("h1") : null;
if (siteHeader && siteHeaderTitle && !siteHeader.querySelector(".header-info-button")) {
  const headerBrand = document.createElement("div");
  headerBrand.className = "header-brand";
  siteHeader.insertBefore(headerBrand, siteHeaderTitle);
  headerBrand.appendChild(siteHeaderTitle);

  const infoButton = document.createElement("button");
  infoButton.className = "header-info-button";
  infoButton.type = "button";
  infoButton.setAttribute("aria-label", "サイトについて");
  infoButton.setAttribute("aria-expanded", "false");
  infoButton.setAttribute("aria-controls", "site-info");
  infoButton.textContent = "i";
  headerBrand.appendChild(infoButton);
}
if (!document.querySelector("#site-info")) {
  const infoModal = document.createElement("div");
  infoModal.id = "site-info";
  infoModal.className = "info-modal";
  infoModal.hidden = true;
  infoModal.innerHTML =
    '<div class="info-modal-content" role="dialog" aria-modal="true" aria-labelledby="info-modal-title">' +
    '<button class="info-modal-close" type="button" aria-label="閉じる">×</button>' +
    '<h2 id="info-modal-title">サイトについて</h2>' +
    '<nav class="info-toc" aria-label="目次">' +
    '<p class="info-toc-title">目次</p>' +
    "<ul>" +
    '<li><a href="#info-overview">サイト概要</a></li>' +
    '<li><a href="#info-notes">注意事項</a></li>' +
    '<li><a href="#info-youtube">YouTubeについて</a></li>' +
    '<li><a href="#info-content">掲載情報について</a></li>' +
    '<li><a href="#info-music">掲載楽曲について</a></li>' +
    "</ul>" +
    "</nav>" +
    '<h3 id="info-overview">サイト概要</h3>' +
    "<p>当サイトは、野島昭生さん、裕史さん、健児さん、透也さん、悠生さん、瑠玖さんに関する情報をまとめた非公式サイトです。</p>" +
    '<h3 id="info-notes">注意事項</h3>' +
    "<p>当サイトは、株式会社シグマ・セブン様、株式会社青二プロダクション様、株式会社松竹エンタテインメント様、株式会社劇団ひまわり様及び各種関係会社様とは一切関係ありません。</p>" +
    "<p>当サイトに関するお問い合わせは、サイト管理者までお願いいたします。関係各所へのお問い合わせはご遠慮ください。</p>" +
    '<p>制作・管理 : 七瀬 (<a href="https://x.com/noji_thanks?s=11" target="_blank" rel="noopener noreferrer">@Noji_Thanks</a>)</p>' +
    '<p><a href="https://wavebox.me/wave/3y1j72m1gb0cldc4/" target="_blank" rel="noopener noreferrer">お問い合わせフォームはこちら</a></p>' +
    '<h3 id="info-youtube">YouTubeについて</h3>' +
    "<p>当サイトでは、YouTubeから提供されているIFrame Player APIを利用し、動画を再生しています。動画の編集は一切行っておりません。</p>" +
    "<p>再生回数・広告収入などは全て元動画に帰属します。</p>" +
    "<p>広告ブロッカー等の拡張機能や設定によっては、動画が正常に再生されない場合があります。</p>" +
    '<h3 id="info-content">掲載情報について</h3>' +
    "<p>当サイトに掲載している出演情報等は、一般に公開されている情報をもとに管理者が整理・掲載しています。掲載内容に誤りや不足等がございましたら、管理者までご連絡ください。</p>" +
    "<p>掲載情報は予告なく変更・削除される場合があります。</p>" +
    "<p>Dataページでは、実在の人物の名前も含め、敬称を省略して表記しています。</p>" +
    '<h3 id="info-music">掲載楽曲について</h3>' +
    "<p>オリジナル楽曲、キャラクターソング、配信・ライブ等での歌唱など、YouTube上で正式なチャンネルから一般公開されているものは原則として全て掲載対象としています(ただし、イントロから1番の終わりまで、またはそれ以上の長さで配信されているものに限ります)。現在削除されている動画・非公開となっている動画、YouTube以外のプラットフォーム(ニコニコ動画、TikTokなど)でアップロードされている動画、その他一般に無料で視聴できない動画については掲載していません。</p>" +
    "<p>なお、歌唱部分のみの抜粋が難しい場合には、歌唱前後・歌唱中の会話なども曲中に含まれている場合があります。</p>" +
    "<p>また、歌唱人数が10人以上の場合、視認性の観点からメンバー内訳の記載を省略する場合があります。</p>" +
    "</div>";
  document.body.appendChild(infoModal);
}
const siteInfoButton = document.querySelector(".header-info-button");
const infoModal = document.querySelector("#site-info");
const infoCloseButton = infoModal ? infoModal.querySelector(".info-modal-close") : null;
if (siteInfoButton && infoModal && infoCloseButton) {
  siteInfoButton.addEventListener("click", () => {
    infoModal.hidden = false;
    siteInfoButton.setAttribute("aria-expanded", "true");
    infoCloseButton.focus();
  });
  infoModal.querySelectorAll(".info-toc a").forEach((tocLink) => {
    tocLink.addEventListener("click", (event) => {
      event.preventDefault();
      const target = infoModal.querySelector(tocLink.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
  infoCloseButton.addEventListener("click", () => {
    infoModal.hidden = true;
    siteInfoButton.setAttribute("aria-expanded", "false");
    siteInfoButton.focus();
  });
  infoModal.addEventListener("click", (event) => {
    if (event.target === infoModal) {
      infoModal.hidden = true;
      siteInfoButton.setAttribute("aria-expanded", "false");
      siteInfoButton.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !infoModal.hidden) {
      infoModal.hidden = true;
      siteInfoButton.setAttribute("aria-expanded", "false");
      siteInfoButton.focus();
    }
  });
}
