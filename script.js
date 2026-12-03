const cards = document.getElementById("cards");
const search = document.getElementById("search");
const typeFilter = document.getElementById("type-filter");
const yearFilter = document.getElementById("year-filter");
const empty = document.getElementById("empty");

const formatDate = value => {
  if (!value) return "Chưa rõ ngày";
  const d = new Date(value + "T00:00:00");
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("vi-VN");
};
const typeName = type => ({image:"HÌNH ẢNH",video:"VIDEO",post:"BÀI ĐĂNG"}[type] || "POP");

function initYears(){
  [...new Set(POPS.map(p => (p.date || "").slice(0,4)).filter(Boolean))]
    .sort((a,b)=>b.localeCompare(a))
    .forEach(year => {
      const option = document.createElement("option");
      option.value = year; option.textContent = year; yearFilter.append(option);
    });
}
function render(){
  const q = search.value.trim().toLowerCase();
  const type = typeFilter.value, year = yearFilter.value;

  const activeAlbum =
    document.querySelector(".album-tab.active")?.dataset.category || "all";

  const filtered = POPS.filter(p => {
    const haystack = [p.title,p.description,p.date,p.type].join(" ").toLowerCase();

    const matchSearch = !q || haystack.includes(q);
    const matchType = type === "all" || p.type === type;
    const matchYear = year === "all" || (p.date || "").startsWith(year);
    const matchAlbum = activeAlbum === "all" || (p.category || "all") === activeAlbum;

    return matchSearch && matchType && matchYear && matchAlbum;
  }).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  cards.innerHTML = "";
  filtered.forEach(p => {
    const article = document.createElement("article");
    article.className = "pop-card";
    const thumb = document.createElement("div"); thumb.className = "pop-thumb";
    if(p.image){
      const img = document.createElement("img"); img.src=p.image; img.alt=p.title||"Delight POP";
      img.loading="lazy"; thumb.append(img);
    } else {
      const placeholder = document.createElement("span"); placeholder.className="thumb-placeholder";
      placeholder.textContent="D!"; thumb.append(placeholder);
    }
    const info = document.createElement("div"); info.className="pop-info";
    const topline = document.createElement("div"); topline.className="pop-topline";
    const category = document.createElement("span"); category.textContent=typeName(p.type);
    const date = document.createElement("span"); date.textContent=formatDate(p.date);
    topline.append(category,date);
    const title = document.createElement("h3"); title.textContent=p.title||"POP không có tiêu đề";
    const desc = document.createElement("p"); desc.textContent=p.description||"";
    info.append(topline,title,desc);
    if(p.url){
      const link=document.createElement("a"); link.className="pop-link"; link.href=p.url;
      link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="XEM BÀI GỐC ↗"; info.append(link);
    }
    article.append(thumb,info); cards.append(article);
  });
  document.getElementById("total-count").textContent=POPS.length;
  document.getElementById("result-label").textContent=`ĐANG HIỂN THỊ ${filtered.length} / ${POPS.length} BÀI ĐĂNG`;
  empty.hidden=filtered.length!==0;
}
initYears(); render();
search.addEventListener("input",render);
typeFilter.addEventListener("change",render);
yearFilter.addEventListener("change",render);
cards.addEventListener("click", function(event) {
  const img = event.target.closest(".pop-thumb img");
  if (!img) return;

  const viewer = document.createElement("div");
  viewer.className = "image-viewer";

  const fullImage = document.createElement("img");
  fullImage.src = img.src;
  fullImage.alt = img.alt;

  const close = document.createElement("button");
  close.className = "image-viewer-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Đóng ảnh");

  viewer.append(fullImage, close);
  document.body.append(viewer);

  viewer.addEventListener("click", () => viewer.remove());
});

/* =================================
   DELIGHT POP - MESSAGE ARCHIVE
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("message-search");
  const yearFilter = document.getElementById("message-year");
  const messageList = document.getElementById("message-list");
  const countLabel = document.getElementById("message-count");

  if (!searchInput || !yearFilter || !messageList || !countLabel) {
    return;
  }

  const messages = Array.from(
    messageList.querySelectorAll(".message-card")
  );

  // Tự động lấy năm từ ngày tin nhắn
  const years = [...new Set(
    messages.map(card => {
      const date = card.querySelector(".message-date span");
      return date?.textContent.trim().slice(0, 4);
    }).filter(Boolean)
  )].sort((a, b) => b - a);

  years.forEach(year => {
    const option = document.createElement("option");
    option.value = year;
    option.textContent = year;
    yearFilter.appendChild(option);
  });

  function filterMessages() {
    const keyword = searchInput.value
      .toLowerCase()
      .trim();

    const selectedYear = yearFilter.value;
    let visibleCount = 0;

    messages.forEach(card => {
      const content = card.textContent.toLowerCase();
      const date = card.querySelector(".message-date span")
        ?.textContent.trim();

      const matchesKeyword = content.includes(keyword);
      const matchesYear =
        selectedYear === "all" ||
        date?.startsWith(selectedYear);

      const visible = matchesKeyword && matchesYear;

      card.style.display = visible ? "" : "none";

      if (visible) visibleCount++;
    });

    countLabel.textContent =
      `ĐANG HIỂN THỊ ${visibleCount} TIN NHẮN`;

    let emptyMessage = messageList.querySelector(".no-messages");

    if (visibleCount === 0) {
      if (!emptyMessage) {
        emptyMessage = document.createElement("p");
        emptyMessage.className = "no-messages";
        emptyMessage.textContent = "Không tìm thấy tin nhắn nào.";
        messageList.appendChild(emptyMessage);
      }
    } else if (emptyMessage) {
      emptyMessage.remove();
    }
  }

  searchInput.addEventListener("input", filterMessages);
  yearFilter.addEventListener("change", filterMessages);

  filterMessages();
});
