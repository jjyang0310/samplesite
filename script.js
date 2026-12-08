
/* ===== 取得元素 ===== */

const card = document.getElementById("card");
const container = document.getElementById("container");
const flipBtn = document.getElementById("flipBtn");


/* ===== 名片翻轉 ===== */

function flipCard() {
  card.classList.toggle("flipped");
}


/* 點擊名片翻轉：忽略連結的點擊 */

card.addEventListener("click", function(event) {

  // 點擊 Gmail 或其他連結時，不翻轉名片
  if (event.target.closest("a")) {
    return;
  }

  flipCard();

});


/* 點擊翻轉按鈕 */

flipBtn.addEventListener("click", function(event) {
  event.stopPropagation();
  flipCard();
});


/* ===== 滑鼠追蹤 3D 傾斜 ===== */

container.addEventListener("mousemove", function(event) {

  // 手機不執行滑鼠傾斜
  if (!window.matchMedia("(hover: hover)").matches) {
    return;
  }

  const rect = container.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const centerX = (x / rect.width - 0.5) * 2;
  const centerY = (y / rect.height - 0.5) * 2;

  const rotateY = centerX * 10;
  const rotateX = -centerY * 10;

  container.style.setProperty("--tiltX", rotateX + "deg");
  container.style.setProperty("--tiltY", rotateY + "deg");

});


/* ===== 滑鼠離開恢復原狀 ===== */

container.addEventListener("mouseleave", function() {

  container.style.setProperty("--tiltX", "0deg");
  container.style.setProperty("--tiltY", "0deg");

});
