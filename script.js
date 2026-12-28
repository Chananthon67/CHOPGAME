
const games = [
  {
    id: 1,
    name: "Minecraft",
    image: "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/screenshots/CREATE_BuildAlmostAnything.png?v=1720766884655",
    oldPrice: 899,
    price: 629,
    description: "เกมแนว Sandbox ที่ให้อิสระในการสร้างสิ่งต่าง ๆ สำรวจโลกกว้าง และเอาชีวิตรอดจากมอนสเตอร์",
    details: "Minecraft เป็นเกมที่เปิดโอกาสให้ผู้เล่นสร้างบ้าน เมือง และสิ่งก่อสร้างได้อย่างอิสระ สามารถเล่นคนเดียวหรือเล่นกับเพื่อนก็ได้ มีทั้งโหมด Survival ที่ต้องรวบรวมทรัพยากรและเอาชีวิตรอด และโหมด Creative ที่สามารถสร้างสิ่งต่าง ๆ ได้โดยไม่จำกัด"
  },
  {
    id: 2,
    name: "Grand Theft Auto V",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    oldPrice: 599,
    price: 299,
    description: "เกม Open World ที่มีโลกขนาดใหญ่ ภารกิจมากมาย และอิสระในการสำรวจ",
    details: "Grand Theft Auto V เป็นเกมแนว Open World ที่มีฉากอยู่ในเมือง Los Santos ผู้เล่นสามารถสลับเล่นตัวละครหลักทั้งสามคน ทำภารกิจ ขับรถ สำรวจเมือง และสนุกกับโหมดออนไลน์ร่วมกับผู้เล่นคนอื่น"
  },
  {
    id: 3,
    name: "PUBG: BATTLEGROUNDS",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    oldPrice: 0,
    price: 0,
    description: "เกม Battle Royale ที่ผู้เล่นต้องเอาชีวิตรอดจนเป็นคนสุดท้าย",
    details: "PUBG เป็นเกมแนว Battle Royale ที่ผู้เล่นจะต้องค้นหาอุปกรณ์และวางแผนการเล่นบนแผนที่ขนาดใหญ่ พร้อมแข่งขันกับผู้เล่นคนอื่นเพื่อเป็นผู้รอดชีวิตคนสุดท้าย"
  },
  {
    id: 4,
    name: "Elden Ring",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    oldPrice: 1290,
    price: 903,
    description: "เกม Action RPG ในโลกแฟนตาซีที่เต็มไปด้วยการผจญภัยและศัตรูที่ท้าทาย",
    details: "Elden Ring เป็นเกมแนว Action RPG ที่มีโลกเปิดให้สำรวจ ผู้เล่นสามารถพัฒนาตัวละคร เลือกอาวุธและรูปแบบการต่อสู้ รวมถึงค้นพบพื้นที่ลับและต่อสู้กับบอสที่มีความท้าทาย"
  },
  {
    id: 5,
    name: "Cyberpunk 2077",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    oldPrice: 999,
    price: 499,
    description: "เกม RPG โลกอนาคตในเมือง Night City ที่เต็มไปด้วยเทคโนโลยี",
    details: "Cyberpunk 2077 เป็นเกมแนว Open World RPG ที่เกิดขึ้นในเมือง Night City ผู้เล่นรับบทเป็น V สามารถปรับแต่งตัวละคร เลือกทักษะ ทำภารกิจ และตัดสินใจที่ส่งผลต่อเรื่องราวภายในเกม"
  },
  {
    id: 6,
    name: "The Witcher 3: Wild Hunt",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    oldPrice: 790,
    price: 316,
    description: "เกม RPG แนวแฟนตาซีที่มีเนื้อเรื่องเข้มข้นและโลกกว้างให้สำรวจ",
    details: "The Witcher 3 เป็นเกมที่ผู้เล่นรับบทเป็น Geralt นักล่ามอนสเตอร์มืออาชีพ ออกเดินทางตามหา Ciri พร้อมทำภารกิจ ต่อสู้กับสัตว์ประหลาด และตัดสินใจที่ส่งผลต่อเรื่องราวของเกม"
  }
];

const productList = document.getElementById("productList");
const productDetail = document.getElementById("productDetail");
const detailContent = document.getElementById("detailContent");
const searchInput = document.getElementById("searchInput");
const backButton = document.getElementById("backButton");

function getDiscount(game) {
  if (game.oldPrice === 0) return 0;
  return Math.round((game.oldPrice - game.price) / game.oldPrice * 100);
}

function showProducts(list) {
  productList.innerHTML = "";

  if (list.length === 0) {
    productList.innerHTML = "<p>ไม่พบเกมที่ค้นหา</p>";
    return;
  }

  list.forEach(game => {
    const discount = getDiscount(game);

    const priceHTML = game.price === 0
      ? `<span class="free-price">FREE</span>`
      : `
        <span class="old-price">฿${game.oldPrice.toLocaleString("th-TH")}</span>
        <span class="new-price">฿${game.price.toLocaleString("th-TH")}</span>
      `;

    const badgeHTML = game.price === 0
      ? `<span class="discount-badge">FREE</span>`
      : `<span class="discount-badge">-${discount}% OFF</span>`;

    productList.innerHTML += `
      <article class="product-card">
        ${badgeHTML}
        <img
          class="product-image"
          src="${game.image}"
          alt="${game.name}"
          onerror="this.style.display='none'"
        >
        <div class="product-info">
          <h3>${game.name}</h3>
          <p>${game.description}</p>
          <div class="price-area">${priceHTML}</div>
          <button class="detail-button" onclick="showDetail(${game.id})">
            ดูรายละเอียดเกม
          </button>
        </div>
      </article>
    `;
  });
}

function showDetail(id) {
  const game = games.find(item => item.id === id);
  const discount = getDiscount(game);

  const priceHTML = game.price === 0
    ? `<span class="free-price">FREE</span>`
    : `
      <span class="old-price">฿${game.oldPrice.toLocaleString("th-TH")}</span>
      <span class="new-price">฿${game.price.toLocaleString("th-TH")}</span>
      <p>ลดราคาพิเศษ ${discount}%</p>
    `;

  detailContent.innerHTML = `
    <div class="detail-layout">
      <img
        src="${game.image}"
        alt="${game.name}"
        onerror="this.style.display='none'"
      >
      <div class="detail-text">
        <p class="eyebrow">CHRISTMAS SALE 2026</p>
        <h2>${game.name}</h2>
        <p>${game.description}</p>
        <h3>รายละเอียดเกม</h3>
        <p>${game.details}</p>
        <div class="detail-price">${priceHTML}</div>
        <p>โปรโมชั่นพิเศษในช่วงเทศกาล Christmas Sale 2026</p>
      </div>
    </div>
  `;

  productList.classList.add("hidden");
  document.querySelector(".section-heading").classList.add("hidden");
  productDetail.classList.remove("hidden");

  productDetail.scrollIntoView({ behavior: "smooth" });
}

function backToProducts() {
  productDetail.classList.add("hidden");
  productList.classList.remove("hidden");
  document.querySelector(".section-heading").classList.remove("hidden");
  detailContent.innerHTML = "";

  productList.scrollIntoView({ behavior: "smooth" });
}

backButton.addEventListener("click", backToProducts);

searchInput.addEventListener("input", function () {
  const keyword = this.value.toLowerCase();

  const filteredGames = games.filter(game =>
    game.name.toLowerCase().includes(keyword)
  );

  showProducts(filteredGames);
});

// Countdown to January 5, 2027
const saleEnd = new Date("2027-01-05T23:59:59").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = saleEnd - now;
  const countdown = document.getElementById("countdown");

  if (distance <= 0) {
    countdown.innerHTML = "<span>โปรโมชั่นสิ้นสุดแล้ว</span>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  countdown.innerHTML = `
    <div class="time-box">
      <strong>${days}</strong>
      <small>วัน</small>
    </div>
    <div class="time-box">
      <strong>${hours}</strong>
      <small>ชั่วโมง</small>
    </div>
    <div class="time-box">
      <strong>${minutes}</strong>
      <small>นาที</small>
    </div>
    <div class="time-box">
      <strong>${seconds}</strong>
      <small>วินาที</small>
    </div>
  `;
}

showProducts(games);
updateCountdown();
setInterval(updateCountdown, 1000);
