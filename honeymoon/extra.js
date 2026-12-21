// v3에서 더한 데이터: 날마다 챙길 것, 현금 팁, 예약, 빈 자리, 추가 할 일

const FIXED_KINDS = ["flight", "hotel", "tour"]; // 🔒 고정. 나머지(food, cafe, shop)는 🍽️ 말랑

// 원래 일정에 없던 빈 자리 (말랑)
const EMPTY_SLOTS = {
  D7: [{ at: 1, stop: { c: "food", time: "점심", cat: "끼니", name: "", note: "", empty: true } }],
  D8: [{ at: 0, stop: { c: "cafe", time: "아침", cat: "체크아웃 전", name: "", note: "", empty: true } }],
};

const DAY_EXTRA = {
  D1: { gear: ["여권", "ESTA 승인서", "숙소·투어 바우처", "디파짓용 카드"], cash: [{ what: "공항 픽업 팁", usd: 20 }] },
  D2: { gear: ["와이켈레 VIP 쿠폰북", "편한 신발", "선크림"], cash: [{ what: "동부해안 투어 팁", usd: 10 }], reserve: "치즈케익팩토리 저녁 (OpenTable · 메모에 Honeymoon)" },
  D3: { gear: ["선크림", "모자·선글라스", "보냉 텀블러"], cash: [] },
  D4: { gear: ["방수팩", "래시가드·수영복", "아쿠아슈즈", "선크림", "밝은 옷 + 얇은 자켓 (별밤)"], cash: [] },
  D5: { gear: ["얇은 겉옷 (크루즈)", "보조배터리"], cash: [], reserve: "트로픽스 바 & 그릴 금요일 밤 (OpenTable · 불꽃놀이)" },
  D6: { gear: ["운동화 (필수)", "선크림", "모자"], cash: [], wake: "픽업 07:00~07:30" },
  D7: { gear: ["JCB 카드 (트롤리)", "쇼핑 리스트", "캐리어 정리"], cash: [] },
  D8: { gear: ["여권", "E-ticket (KE052)", "충전 케이블 챙기기"], cash: [], wake: "~11:00 체크아웃 · 14:25 출발" },
};

const CASH_PER_PERSON = [
  { what: "공항 픽업 (1일차)", usd: 20 },
  { what: "동부해안 투어 (2일차)", usd: 10 },
  { what: "무료 스냅 (날짜 미정)", usd: 20 },
];

// 원래 할 일에 더하는 것
const PRE_EXTRA = [
  { group: "예약 및 서류", id: "pre_cheesecake", text: "치즈케익팩토리 1/12 저녁 예약 (OpenTable · Honeymoon 메모)" },
  { group: "예약 및 서류", id: "pre_tropics", text: "트로픽스 1/15 금요일 밤 예약 (불꽃놀이 자리)" },
  { group: "예약 및 서류", id: "pre_snap", text: "무료 스냅 날짜 정하기 (월~금 오전)" },
];

const SHOP_LIST = [
  { group: "꼭 사올 것", id: "shop_moni", text: "Moni · 하와이안 리락쿠마, 선탠 에스더 버니, 큐피" },
  { group: "꼭 사올 것", id: "shop_mart", text: "마트 향기템 · 도브×크럼블 스크럽, eos 바닐라 바디워시" },
  { group: "꼭 사올 것", id: "shop_abc", text: "ABC 스토어 · 마카다미아, 태닝키티, 티 2장 $38 (영수증 모으기)" },
  { group: "꼭 사올 것", id: "shop_chiikawa", text: "치이카와 태닝햄냥토 접이식 가방 $14.99 (알라모아나 MINISO 3층)" },
  { group: "꼭 사올 것", id: "shop_royal", text: "로열 하와이안 · 알로하 키라(C동 1층), 키라 앤 미피, 스투시" },
  { group: "꼭 사올 것", id: "shop_patagonia", text: "파타고니아 · 파탈로하 & 로고 티셔츠" },
  { group: "꼭 사올 것", id: "shop_snack", text: "호놀룰루 쿠키, 로얄 코나 커피, 마카다미아, 오히아 생꿀" },
  { group: "꼭 사올 것", id: "shop_walmart", text: "월마트·타겟 · 비타민, 타이레놀, 돌 파인애플 젤리" },
];

const CAT_EMOJI = { food: "🍴", cafe: "☕", shop: "🛍️" };
const CAT_NAME = { food: "맛집", cafe: "카페·디저트", shop: "쇼핑" };
const KIND_EMOJI = { flight: "✈️", hotel: "🏨", tour: "🌺", food: "🍴", cafe: "☕", shop: "🛍️" };
