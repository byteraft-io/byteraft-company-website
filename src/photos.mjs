// Stock photography. Every file is CC0 (free for commercial use, no attribution needed); `src` is the page it came from.
// The photos show places and working scenes. They are not our staff, office or clients: never caption them as such.
// Files: assets/photo/<key>-<width>.webp for each width in `w`. To add one, resize it to those widths and list it here.
const C = 'https://commons.wikimedia.org/wiki/File:';
const S = 'https://stocksnap.io/photo/';
export const PHOTOS = {
  market: { w: [640, 960, 1600, 2200], size: [2200, 1464], src: C + 'Hong_Kong_(Unsplash_5VVpEHPv1yo).jpg', 'zh-Hant': '香港舊區街市，兩旁是舊式大廈，街上是攤檔和招牌', en: 'A Hong Kong street market between two rows of old apartment blocks' },
  shops: { w: [640, 960, 1600], size: [1600, 958], src: C + 'Hong_Kong_(Unsplash_YsPVzglFc60).jpg', 'zh-Hant': '香港街道，店舖招牌林立', en: 'A Hong Kong street lined with shops and hanging signs' },
  store: { w: [640, 960], size: [960, 641], src: S + 'clothes-jackets-72V88M4FAC', 'zh-Hant': '服裝店內的貨架和陳列枱', en: 'Shelves and a display table inside a clothing shop' },
  phone: { w: [640, 960, 1600], size: [1600, 900], src: C + 'Hong_Kong_(Unsplash_eQINeWMM97E).jpg', 'zh-Hant': '一隻手拿著手機，背景是香港的屋邨大廈', en: 'A hand holding a phone in front of Hong Kong tower blocks' },
  handphone: { w: [640, 960, 1600], size: [1600, 1060], src: C + 'Businessman_with_coffee_outdoors_(Unsplash).jpg', 'zh-Hant': '一個人站著使用手機，旁邊有一杯奶茶', en: 'A person using a phone beside a glass of milk tea' },
  coder: { w: [640, 960, 1600], size: [1600, 1067], src: C + 'Laptop_coding_programs_(Unsplash).jpg', 'zh-Hant': '一個人在手提電腦前寫程式', en: 'A person writing code on a laptop' },
  code: { w: [640, 960, 1600], size: [1600, 1067], src: C + 'Code_on_computer_monitor_(Unsplash).jpg', 'zh-Hant': '電腦屏幕上的程式碼', en: 'Program code on a monitor' },
  skyline: { w: [640, 960, 1600, 2200], size: [2200, 1467], src: C + 'Hong_Kong_(Unsplash_pZFOGkYX_Dc).jpg', 'zh-Hant': '由山上望向密集的住宅大廈和遠處的山', en: 'Dense tower blocks and distant hills seen from a hillside' },
  facade: { w: [640, 960, 1600], size: [1600, 1067], src: C + 'Hong_Kong_(Unsplash_IOE3kREzq08).jpg', 'zh-Hant': '香港舊式大廈外牆，裝有窗花和冷氣機', en: 'The front of an old Hong Kong building with window grilles and air conditioners' },
  cables: { w: [640, 960], size: [960, 641], src: S + 'network-cable-QVKM5X26VN', 'zh-Hant': '黃色網絡線的接頭', en: 'Connectors on yellow network cables' },
  team: { w: [640, 960], size: [960, 640], src: S + 'business-people-FRU4Y0OBEY', 'zh-Hant': '幾個人圍著桌子用手提電腦工作，從上方拍攝', en: 'People working on laptops around a table, seen from above' },
  boardroom: { w: [640, 960], size: [960, 640], src: S + 'table-chairs-7OPWOSQFXS', 'zh-Hant': '窗邊的長會議桌', en: 'A long meeting table beside a row of windows' },
  carton: { w: [640, 960], size: [960, 640], src: S + 'cardboard-box-USP4WCYPBW', 'zh-Hant': '印有單號和貨品編號欄的紙箱', en: 'A carton printed with PO and item number fields' },
  cafe: { w: [640, 960], size: [960, 540], src: S + 'coffee-cafe-ICUFSN4V4U', 'zh-Hant': '咖啡師在吧枱沖咖啡', en: 'A barista pouring milk into a cup at a counter' },
  board: { w: [640, 960], size: [960, 657], src: S + 'office-graph-3PLFDQQZ5M', 'zh-Hant': '一個人在白板前講解', en: 'A person writing on a whiteboard in a glass-walled room' },
  meeting: { w: [640, 960], size: [960, 640], src: S + 'business-office-IHBPBLYUFE', 'zh-Hant': '三個人在會議桌前討論', en: 'Three people in discussion at a meeting table' },
  taipei: { w: [640, 960, 1600, 2200], size: [2200, 1189], src: C + 'Sunset_over_Taipei_City_(Unsplash).jpg', 'zh-Hant': '日落時的台北市，遠處是台北 101', en: 'Taipei at sunset with Taipei 101 in the distance' },
  station: { w: [640, 960, 1600], size: [1600, 1061], src: C + 'Taipei_Railway_station_interior_(Unsplash).jpg', 'zh-Hant': '台北車站大廳', en: 'The main hall of Taipei railway station' },
};
export const photoAlts = (lang) => Object.fromEntries(Object.entries(PHOTOS).map(([k, p]) => [k, p[lang]]));
