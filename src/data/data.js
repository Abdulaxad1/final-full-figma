import sourceProducts from "./datra.js";

const formatPrice = (price) =>
  `${new Intl.NumberFormat("ru-RU").format(price)} so'm`;

const cdnProductImages = [
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1757586412-96fr7x2kzqsjlz8mcf71kch3hnj1j65h.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-139/1774949798-260305150018795522.png",
  "https://s3.fortifai.uz/shop/moderation/partner-813/1764663419-ip 17 - Made with PosterMyWall (2).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1756280318-Без названия (9).png",
  "https://s3.fortifai.uz/shop/moderation/partner-857/1761288795-photo_2025-10-24_11-43-41.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1758522442-e271018d-85c8-48dc-9e97-ded0434c9f57_1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1774417434-photo_2026-03-25_10-37-25.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-813/1752576335-White Maximalist I Phone Sale A4 (1) - Made with PosterMyWall (3).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1326/1776850818-wb_795222651_1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-139/1775016486-1762955301-1761112346-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-813/1757934278-1757586713-2054.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1755499110-Без названия.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1749457253-optimize.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-842/1761124352-photo_5_2025-10-22_14-07-23.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1742203978-photo_2025-03-10_17-02-18.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1738213945-1737953365107-zh9t7of8wM5rWJ6AP1ZElq1KWAWpdxaa-lg.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-842/1739518968-1676568868.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-538/1760254498-optira.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-813/1752908197-White_Maximalist_I_Phone_Sale_A4_2_Made_with_PosterMyWall_1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1411/1769086392-6+128 Черный.png",
  "https://s3.fortifai.uz/shop/moderation/partner-584/1740990121-43(1)-min.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-842/1754556866-photo_2_2025-08-06_18-41-20.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1776768001-5.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1764656161-Снимок экрана 2025-12-02 085839.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1741608198-photo_2025-03-10_17-02-18.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1258/1757931681-1757743182-1757675341-3 (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1766566421-photo_2025-12-24_13-39-43.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1346/1768825824-itu4H2hCGV6WuaZNaElicRVJuAJeepjD.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1258/1757932121-1757743356-1757673156-1 (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-842/1757314041-Frame 1321317676.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1742190240-7.png",
  "https://s3.fortifai.uz/shop/moderation/partner-584/1740989309-32 (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-842/1762436770-photo_4_2025-11-06_18-40-21.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1392/1775733507-photo_2026-04-09_15-22-42.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-139/1768395275-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1315/1750998260-photo_2025-06-27_09-22-20.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-838/1751609331-1739860388-photo_2025-02-18_11-32-46.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1765005157-Снимок экрана 2025-12-06 100912.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1758279949-11584e28-7870-402d-8e41-c257fd4eafbe_Artboard-1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-584/1740390966-1 без фон-Photoroom.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1206/1752580169-ChatGPT Image 15 июл. 2025 г., 16_31_52 1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-584/1738759104-1-Photoroom.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1379/1765597471-photo_2025-12-12_21-23-21.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-813/1771240732-1757934278-1757586713-2054 (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1411/1776324577-photo_2026-04-15_14-31-25 (2).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1265/1772100176-image.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-720/1775821509-Новый проект - 2026-04-10T164457.830.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1764845613-Снимок экрана 2025-12-04 135241.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1413/1769064766-d3fru68op562uss33f5g.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1433/1772526366-at.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1418/1772710680-optima oq 512 x 512Artboard 1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1388/1772712249-13.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1727517147-7.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775461618-35.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775460508-9.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1448/1774516816-COMPLI-SKRABY-ОРАНЖ.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775460865-23.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775461798-38.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1448/1774516729-CAFEMIM-GELCLS-РОЗОВ-400.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775460539-10.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1448/1774516844-COMPLI-SKRABY-ЛАЙМ.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1448/1774517092-COMPLI-SPREY15-ПРОЗР.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1776433433-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777402855-9785041896232.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777400688-9785041565442.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777417561-9785041573812.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777401482-9785002506989.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777417878-9785041156848.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777401193-9785041868482.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777416931-9785699943982.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777403295-9785040939077.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777417095-9785042082368.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1473/1777416484-9785041553395.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1761213621-cu8fipmi4n324lr5kh20.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1415/1776339032-photo_2026-04-16_16-26-01.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1212/1750302397-cven8srvgbkm5ehl75hg.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1775563693-Снимок экрана 2026-04-07 165856.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1415/1773394099-photo_2026-03-13_14-25-26.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1415/1768849340-photo_2026-01-19_23-58-48.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1761212731-1735300816-Дизайн без названия (2).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1277/1747463128-photo_2025-05-14_12-34-52-Photoroom.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1744715793-oYF0uUJRJeIkvPatpdYF.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1329/1755229473-M-1 prtvium1-Темно-серый (2).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1347/1758359256-1724658106-1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1274/1762496210-Снимок экрана 2025-11-07 091331.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1347/1763532647-1727702652-58xui2uga2ri.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1747211747-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1279/1775640657-Снимок экрана 2026-04-08 143031.png",
  "https://s3.fortifai.uz/shop/moderation/partner-630/1769835442-photo_5375141808943336982_y (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1362/1762966155-photo_2025-11-12_21-48-49.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-630/1770458916-photo_5325941790336552027_y.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1362/1765304894-photo_2025-12-09_23-23-10.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1126/1760761894-e1d16310-da40-4fe1-bc99-a2d936f63ee6.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1362/1762633045-photo_2025-11-09_01-27-06.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1435/1774599987-198_11zon.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1371/1765534980-photo_5321438190709182766_y.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1362/1767870687-ChatGPT Image 8 янв. 2026 г., 16_09_30.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1368/1764916366-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1266/1776676904-Снимок экрана 2026-04-20 115945.png",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1776945462-original (33) (2) (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1777009619-original (40) (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1765018211-photo_2025-12-06_15-49-39.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1761728711-d1mj3g7nrkoeo1hjeip0 (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1763372585-d3kchu6dd7e1ovecdk9g.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1776944865-original (32) (2).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1777022618-original (42) (1).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-96/1763378681-d2slam34eu2h0tmqh260.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1433/1775561104-1HP.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1756101895-Без названия (6).jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1212/1770202886-1758021433-ThinkBook_16_G8_IRL_CT1_03.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1433/1772440153-1 HP 1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1774687454-Снимок экрана 2026-03-28 114348.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1751372536-299m5v97x7fz5vv8oi5o5lpk1jbi96lr.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1189/1768895250-191.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1770711178-image_2026-02-10_13-03-21.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1774592289-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1433/1770787980-d3mdanbq345h5oamaqq0_resized.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1388/1766401226-50.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1310/1759470683-КРЕСЛО 1118-GREY (28) (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1213/1770188690-Aria LB Black alif.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1310/1771997679-КРЕСЛО TC024Z (26) (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-50/1760880730-csvcja5pq3ggq63efjbg.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1213/1763105494-1 Air Ultra HB Gray Alif.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-50/1754639259-Frame 744 (3).png",
  "https://s3.fortifai.uz/shop/moderation/partner-50/1755167656-Frame 825 (13).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1310/1755345878-КРЕСЛО 968 (3) (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1310/1755072430-КРЕСЛО MC047A (69) (1).png",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1774521001-Снимок экрана 2026-03-26 152932.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1772607914-Снимок экрана 2026-03-04 100227.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1772598969-Снимок экрана 2026-03-04 073313.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1772533995-Снимок экрана 2026-03-03 133139.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1772714442-1.jpg",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1773901301-Снимок экрана 2026-03-19 112055.png",
  "https://s3.fortifai.uz/shop/moderation/partner-4/1762841471-Снимок экрана 2025-11-11 090816.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1077/1767712066-1.png",
  "https://s3.fortifai.uz/shop/moderation/partner-1327/1761215572-a8986dc0-6999-11f0-aeb1-51e3c065030d.jpg",
];

const createPlaceholder = (title, category = "Asaxiy") => {
  const shortTitle = String(title || category).slice(0, 44);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="420" viewBox="0 0 520 420">
      <rect width="520" height="420" rx="28" fill="#f5f8ff"/>
      <rect x="74" y="54" width="372" height="250" rx="24" fill="#ffffff" stroke="#dbe8fb" stroke-width="4"/>
      <circle cx="160" cy="176" r="58" fill="#0874ff" opacity="0.12"/>
      <circle cx="360" cy="176" r="58" fill="#09bfae" opacity="0.13"/>
      <path d="M188 236h144c18 0 32-14 32-32V148c0-18-14-32-32-32H188c-18 0-32 14-32 32v56c0 18 14 32 32 32Z" fill="#0874ff"/>
      <path d="M205 160h110M205 190h80" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
      <text x="260" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#172033">${shortTitle}</text>
      <text x="260" y="376" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#6b7890">${category}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const products = sourceProducts.map((item, index) => {
  const hasDiscount = index % 3 === 0;
  const productName = item.description || item.title;
  const fallbackImage = createPlaceholder(productName, item.type);

  return {
    id: item.id ?? index,
    rawPrice: item.price,
    category: item.type,
    brand: item.brand,
    badge: hasDiscount ? "CHEGIRMA" : "TOP",
    dark: !hasDiscount,
    ribbon: index % 11 === 0 ? "0-0-3" : undefined,
    name: productName,
    image: cdnProductImages[index % cdnProductImages.length] || fallbackImage,
    fallbackImage,
    oldPrice: hasDiscount
      ? formatPrice(Math.round(item.price * 1.12))
      : undefined,
    price: formatPrice(item.price),
    monthly: `${formatPrice(Math.ceil(item.price / 12))} x 12 oy`,
    reviews: `${index % 14} ta sharh`,
    stars: index % 7 === 0 ? 4 : 5,
  };
});

const dataBrands = [
  ...new Set(sourceProducts.map((item) => item.brand).filter(Boolean)),
];

export const navItems = [
  { label: "Super narx", filter: "sale" },
  { label: "Ustamasiz nasiya!", filter: "installment" },
  { label: "Smartfonlar", type: "Smartfon va gadjetlar" },
  { label: "Maishiy texnika", type: "Uy uchun texnika" },
  { label: "Kitoblar", filter: "books" },
  { label: "Televizorlar", type: "Televizorlar" },
  { label: "Noutbuklar", type: "Noutbuklar, kompyuterlar" },
  { label: "Audio texnika", type: "Audiotexnikalar" },
  { label: "Avtotovarlar", type: "Avtotovarlar" },
  { label: "Aqlli uy", type: "Aqlli uy" },
  { label: "Bolalar buyumlari", type: "Bolalar buyumlari" },
  { label: "Qurilish", type: "Qurilish va ta'mirlash" },
];
export const brands = dataBrands.slice(0, 7);

export const headerTools = [
  { icon: "=", label: "Taqqoslash" },
  { icon: "[]", label: "To'lov" },
  { icon: ">", label: "Trek" },
  { icon: "RU", label: "Русский" },
  { icon: "o", label: "" },
];

export const hero = {
  title: "Xiaomi Mi Band 9 Pro (Global) smart-brasleti, Obsidian Black",
  offer: "Taklif: 1-maygacha",
  price: "889 000 so'm",
  oldPrice: "1 069 000 so'm",
  image:
    "https://s3.fortifai.uz/shop/catalog/carousel/374/1776878190-w17_shop_applekunlari_1330x336_uz.png",
  fallbackImage: createPlaceholder("Xiaomi Mi Band 9 Pro", "Super narx"),
  imageAlt: "Xiaomi Mi Band 9 Pro",
  label: "SUPER NARX",
};

export const deal = {
  discount: "-42%",
  books: ["Binafsha shu'lasi", "Talaba"],
  title: "Birgalikda arzon! Talaba + Binafsha shu'lasi",
  oldPrice: "169 000 so'm",
  price: "99 000 so'm",
  monthly: "33 000 sum x 3 mes",
};

export const about = {
  title: "Asaxiy kompaniyasi haqida",
  paragraphs: [
    "Butun O'zbekiston bo'ylab maishiy texnika va elektronika tovarlarini yetkazib beruvchi kompaniyamizning asosiy afzalligi - ko'p yillik ish tajribasi va yaxshi nom qozonib ulgurganidir. Asos solinganidan buyon Asaxiy internet-do'koni va uning jamoasi iste'mol bozorining talablari tendensiyalarini tinimsiz kuzatib kelmoqda.",
    "Kompaniya mutaxassislari mijozlarimizning istaklarini diqqat bilan o'rganishadi, shu bois resurs doimiy tarzda hamyonbop narxlardagi sifatli yangi mahsulotlar bilan boyitib kelmoqda.",
  ],
  accordions: ["Kompaniyaning ish tamoyili", "Bizning afzalliklarimiz"],
  address: [
    '"Asaxiy Books" MCHJ',
    "Ro'yxatdan o'tish raqami: 646439",
    "INN: 305829008",
    "MCHJ rahbari: Allayev Firuz Abdunasimovich",
  ],
};

export const benefits = [
  {
    icon: "[]",
    title: "Endi bozorga borishga hojat yo'q",
    text: "Bizda qulay narxlar va uyga yetkazib berish mavjud",
  },
  {
    icon: ">",
    title: "Tez yetkazib berish",
    text: "Bizning xizmatimiz sizni ajablantiradi",
  },
  {
    icon: "<",
    title: "Siz uchun qulayliklar",
    text: "Nosozlik yuzaga kelganda tez rasmiylashtirish va qaytarish kafolati",
  },
  {
    icon: "[]",
    title: "Bo'lib to'lash",
    text: "3, 6 yoki 12 oy davomida oldindan to'lov yo'q",
  },
];

export const footerGroups = [
  {
    title: "Asaxiy haqida",
    links: [
      "Biz haqimizda",
      "Asaxiyda karyera",
      "Litsenziya va guvohnoma",
      '"Asaxiy" siyosati',
      "Biz bilan aloqa",
    ],
  },
  {
    title: "Mijozlar uchun",
    links: [
      "Ko'p so'raladigan savollar",
      '"El-yurt ishonchi" statusi',
      "Asaxiy Plus",
      "Muddatli to'lov ofertasi",
      "Ommaviy oferta",
    ],
  },
  {
    title: "Ma'lumotlar",
    links: ["Bizning brendlarimiz", "Yangiliklar", "Blog", "Sayt xaritasi"],
  },
  {
    title: "Yetkazib berish va do'konlar",
    buttons: [
      "Bizning do'konlar >",
      "Olib ketish punktlari >",
      "Yetkazib berish >",
    ],
  },
  {
    title: "Biz bilan aloqa",
    links: [
      "+998 71 200 01 05",
      "info@asaxiy.uz",
      "Telegram bot",
      "Gavhar ko'chasi, 124, Toshkent",
    ],
  },
];

export const payments = [
  "UZCARD HUMO",
  "Payme",
  "uzum",
  "click",
  "paynet",
  "xazna",
];
export const socials = ["f", "tg", "ig", "yt", "rss"];
export const copyright =
  "2015 - 2026 Internet-do'kon asaxiy.uz: Maishiy texnikalar va boshqalar. Mahsulotni yetkazib berish barcha viloyatlarda amalga oshiriladi.";
