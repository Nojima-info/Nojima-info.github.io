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
    "<p>このサイトは、野島昭生さん、裕史さん、健児さん、透也さん、悠生さん、瑠玖さんに関する情報をまとめた非公式サイトです。</p>" +
    "<p>株式会社シグマ・セブン様、株式会社青二プロダクション様、株式会社松竹エンタテインメント様、株式会社劇団ひまわり様及び各種関係会社様とは一切関係ありません。</p>" +
    "<p>また、このサイトはスマートフォンでの閲覧を想定し作成しています。</p>" +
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
