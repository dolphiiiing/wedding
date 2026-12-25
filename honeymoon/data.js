// 원본: Pickle '하와이 신혼여행 · 1.11–19' 페이지에서 옮김
const URLS = {
  icn: "https://www.google.com/maps/search/?api=1&query=Incheon+International+Airport",
  hnl: "https://www.google.com/maps/search/?api=1&query=Daniel+K.+Inouye+International+Airport",
  iolani: "https://www.google.com/maps/search/?api=1&query=Iolani+Palace",
  hotel: "https://maps.google.com/?cid=14326977082912695322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  moni: "https://maps.google.com/?cid=5074154487274762812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  coffee: "https://maps.google.com/?cid=12341464010824388520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  iyasume: "https://maps.google.com/?cid=5376767396246791643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  cheesecake: "https://maps.google.com/?cid=17552606231791568209&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  maguro: "https://maps.google.com/?cid=14123139656842618656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  marugame: "https://maps.google.com/?cid=17187360907672717704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  mikawon: "https://maps.google.com/?cid=11682168126650715121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  ivwb: "https://maps.google.com/?cid=18059243887357676323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  shaveice: "https://maps.google.com/?cid=10932580669071653109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  waffleberry: "https://maps.google.com/?cid=14302942841391917626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  nakamura: "https://maps.google.com/?cid=13837661193018325722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  tropics: "https://maps.google.com/?cid=8215225185461263830&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  giovanni: "https://maps.google.com/?cid=1414744568131017062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  waikele: "https://www.google.com/maps/search/?api=1&query=Waikele+Premium+Outlets",
  waikiki: "https://www.google.com/maps/search/?api=1&query=Waikiki+Beach",
};

const DAYS = [
  {
    key: "D1", short: "1일차", date: "1/11(월)", title: "DAY 1 · 도착 · 시내관광 · 리락쿠마", tag: "확정",
    stops: [
      { c: "flight", time: "11:10", cat: "공항 도착", name: "호놀룰루 공항 & 가이드 미팅", note: "수화물 → 왼쪽 Group Gate '허니문리조트' · 픽업팁 $20/인", lat: 21.31869, lng: -157.92241, z: 13, url: URLS.hnl, next: "차량 이동 (시내 경유)" },
      { c: "tour", time: "낮", cat: "포함 투어", name: "호놀룰루 시내관광 (이올라니 궁전)", note: "트롤리 핑크라인 원데이 패스 지급", lat: 21.30694, lng: -157.85889, z: 15, url: URLS.iolani, next: "차량 ~15분" },
      { c: "hotel", time: "15:00~", cat: "숙소 체크인", name: "쉐라톤 프린세스 카이울라니", note: "타워 하이 오션뷰 7박 · 킹베드 우선 요청 · 디파짓 준비", lat: 21.277007, lng: -157.825715, z: 16, url: URLS.hotel, next: "도보 1분" },
      { c: "shop", time: "오후", cat: "한정 굿즈", name: "Moni Honolulu (모니 호놀룰루)", note: "하와이안 리락쿠마 · 선탠 에스더 버니 · 큐피 (~21시)", lat: 21.276099, lng: -157.825843, z: 17, url: URLS.moni, next: "도보 3분" },
      { c: "food", time: "저녁", cat: "포케", name: "Maguro Spot (추천 저녁)", note: "★4.6 · 참치·청새치 강추 ($10~20 · ~20:30)", tip: "비둘기 많음 → 도보 1분 '루비 포케'가 맛은 비슷하고 훨씬 쾌적해요", lat: 21.276439, lng: -157.823489, z: 17, url: URLS.maguro }
    ]
  },
  {
    key: "D2", short: "2일차", date: "1/12(화)", title: "DAY 2 · 동부해안 · 와이켈레 · 치즈케익", tag: "포함 고정",
    stops: [
      { c: "cafe", time: "아침", cat: "카페", name: "호놀룰루커피 (모아나 서프라이더)", note: "05:30 오픈 · 도보 1분 · 하와이안 라떼 (코코넛+마카다미아 풍미)", lat: 21.276837, lng: -157.826671, z: 17, url: URLS.coffee, next: "숙소 픽업 09:00~" },
      { c: "tour", time: "09:00~", cat: "포함 투어", name: "동부해안 투어 + 와이켈레 아울렛", note: "약 5.5시간 · 새우트럭 점심 · 팁 $10/인 · 폴로 등 VIP 쿠폰북!", lat: 21.40246, lng: -158.00965, z: 14, url: URLS.waikele, next: "복귀 후 도보 3분" },
      { c: "food", time: "저녁", cat: "양식 (예약)", name: "치즈케익팩토리 (추천 저녁)", note: "★4.3 · 저녁 예약 필수! · 식전빵 맛집 (~23:00)", tip: "치즈케이크 강추 · 파스타+햄버거 무난 · 낮·저녁 분위기 좋음", lat: 21.277567, lng: -157.827782, z: 17, url: URLS.cheesecake, next: "도보 3분" },
      { c: "cafe", time: "후식", cat: "디저트", name: "아일랜드 빈티지 쉐이브 아이스", note: "★4.5 · 레인보우 + 패션후르츠 필수! (~22:00)", lat: 21.278764, lng: -157.828775, z: 17, url: URLS.shaveice }
    ]
  },
  {
    key: "D3", short: "3일차", date: "1/13(수)", title: "DAY 3 · VIP 섬투어 · 지오반니", tag: "🔒 확정",
    stops: [
      { c: "tour", time: "종일", cat: "🔒 확정 투어", name: "VIP 섬투어 [허니문 전용]", note: "하루 일정 (~18시 귀환) · 2인 $420 ($210/인)", lat: 21.277007, lng: -157.825715, z: 11, url: URLS.hotel, next: "섬투어/노스쇼어 코스" },
      { c: "food", time: "점심", cat: "새우 트럭", name: "지오반니 새우 트럭 (추천)", note: "노스쇼어 10:30~ · 갈릭 스캠피·핫&스파이시", tip: "닭·비둘기 많음 → 맞은편(할레이와 로트) 하늘색 음료 트럭 Pebble에서 음료 사 먹기", lat: 21.67735, lng: -157.948704, z: 13, url: URLS.giovanni, next: "와이키키 복귀" },
      { c: "food", time: "저녁", cat: "우동", name: "마루카메우동 (숙소 도보 4분)", note: "★4.5 · 니쿠타마(냉/온) · 피크타임 피하기 (~22:00)", tip: "맛은 보통 · 가성비 탑 · 튀김 추천", lat: 21.279653, lng: -157.825844, z: 17, url: URLS.marugame }
    ]
  },
  {
    key: "D4", short: "4일차", date: "1/14(목)", title: "DAY 4 · 거북이 스노클링 · 별밤 투어", tag: "🔒 확정",
    stops: [
      { c: "food", time: "아침", cat: "간편식", name: "이야스메 무스비 카페", note: "물놀이 전후 필수 간식! 숙소 도보 3분 ($1~10)", lat: 21.276507, lng: -157.823739, z: 17, url: URLS.iyasume, next: "픽업 / 해변 이동" },
      { c: "tour", time: "낮 4h", cat: "🔒 확정 투어", name: "🐢 거북이 스노클링", note: "약 4시간 · 방수팩·래시가드·선크림! · 2인 $220", lat: 21.27664, lng: -157.8256, z: 14, url: URLS.waikiki, next: "도보 4분 · 휴식 후" },
      { c: "food", time: "이른 저녁", cat: "와인바", name: "아일랜드빈티지와인바 (추천)", note: "★4.4 · 스파이시 포케 & 로코모코", lat: 21.278237, lng: -157.82863, z: 17, url: URLS.ivwb, next: "20:00 전후 픽업" },
      { c: "tour", time: "20:00~", cat: "🔒 확정 투어", name: "🌌 오아후 허니문 별밤 투어", note: "약 2시간 · 밝은 옷 + 얇은 자켓 필수 · 2인 $160", lat: 21.277007, lng: -157.825715, z: 12, url: URLS.hotel }
    ]
  },
  {
    key: "D5", short: "5일차", date: "1/15(금)", title: "DAY 5 · 헬기 · 디너크루즈 · 불꽃놀이", tag: "🔒 확정",
    stops: [
      { c: "cafe", time: "아침", cat: "아사이볼", name: "Waffle and Berry (추천)", note: "숙소 도보 6분 · 상큼한 아사이볼!", lat: 21.279822, lng: -157.828618, z: 17, url: URLS.waffleberry, next: "투어 픽업" },
      { c: "tour", time: "낮 45m", cat: "🔒 확정 투어", name: "🚁 헬기투어 (레인보우)", note: "약 45분 · 9~17시(1시 제외) · 2인 $840", lat: 21.31869, lng: -157.92241, z: 12, url: URLS.hnl, next: "저녁 항구 이동" },
      { c: "tour", time: "저녁", cat: "🔒 확정 투어", name: "🛳️ 스타오브 호놀룰루 디너크루즈", note: "4~5시간 · 2인 $490 ($245/인)", lat: 21.307, lng: -157.865, z: 14, url: URLS.waikiki, next: "금요일 밤 불꽃놀이!" },
      { c: "food", time: "금요일 밤", cat: "불꽃 뷰 명당", name: "트로픽스 바 & 그릴 (힐튼 빌리지)", note: "금요일 불꽃놀이 명당! (~21:00 · 오픈테이블 예약)", tip: "불꽃놀이 명당은 카하나모쿠비치 · 19:45 시작 → 19:00부터 자리 잡고 대기", lat: 21.281652, lng: -157.837514, z: 16, url: URLS.tropics }
    ]
  },
  {
    key: "D6", short: "6일차", date: "1/16(토)", title: "DAY 6 · 쿠알로아 랜치 · 한식 힐링", tag: "🔒 확정",
    stops: [
      { c: "tour", time: "07:00~", cat: "🔒 확정 투어", name: "🦖 쿠알로아 랜치", note: "픽업 7~7:30 · ~15시 종료 · 운동화 착용! · 2인 $410", lat: 21.5213, lng: -157.8373, z: 13, url: "https://www.google.com/maps/search/?api=1&query=Kualoa+Ranch", next: "와이키키 복귀" },
      { c: "food", time: "저녁", cat: "한식·치킨", name: "미가원 & 본스치킨 (도보 4분)", note: "★4.0 · 6일차 한식 땡길 때 딱! (~22:30)", lat: 21.279473, lng: -157.825438, z: 17, url: URLS.mikawon }
    ]
  },
  {
    key: "D7", short: "7일차", date: "1/17(일)", title: "DAY 7 · 자유 쇼핑 · 라멘 · 마무리", tag: "자유일",
    stops: [
      { c: "shop", time: "오전/낮", cat: "쇼핑", name: "로열 하와이안 센터 · 마트 쇼핑", note: "알로하 키라·키라앤미피·스투시·도브×크럼블·eos·태닝키티·치이카와($14.99)", tip: "스투시 오픈런은 7시 대기·9:30쯤 오픈·인당 3개 제한 · 타겟·호놀룰루 쿠키·세포라·alo도", lat: 21.2784, lng: -157.8286, z: 16, url: URLS.hotel, next: "도보 9분" },
      { c: "food", time: "저녁", cat: "라멘", name: "라멘 나카무라", note: "★4.0 · 담백·깔끔한 라멘 (11:00~23:15)", lat: 21.281278, lng: -157.830715, z: 17, url: URLS.nakamura, next: "숙소 복귀 · 짐 싸기" },
      { c: "hotel", time: "밤", cat: "마무리", name: "쉐라톤 프린세스 마지막 밤", note: "캐리어 정리 · 내일 ~11시 체크아웃", lat: 21.277007, lng: -157.825715, z: 16, url: URLS.hotel }
    ]
  },
  {
    key: "D8", short: "8일차", date: "1/18(월)", title: "DAY 8–9 · 체크아웃 · 귀국", tag: "확정",
    stops: [
      { c: "hotel", time: "~11:00", cat: "체크아웃", name: "쉐라톤 프린세스 체크아웃", note: "국제선 시간에 따라 조식 불가 가능", lat: 21.277007, lng: -157.825715, z: 16, url: URLS.hotel, next: "공항 이동" },
      { c: "flight", time: "14:25", cat: "출국", name: "호놀룰루 출발 (KE052 · B787)", note: "대한항공 직항 · 이코노미(L)", lat: 21.31869, lng: -157.92241, z: 13, url: URLS.hnl, next: "+1일 비행" },
      { c: "flight", time: "1/19 20:20", cat: "도착", name: "인천공항 도착 🎉", note: "하식이 ♥ 진아 신혼여행 완료!", lat: 37.46019, lng: 126.44069, z: 12, url: URLS.icn }
    ]
  }
];

const PRE_LIST = [
  { group: "예약 및 서류", id: "pre_esta", text: "ESTA 신청·승인 (완료 ✅)" },
  { group: "예약 및 서류", id: "pre_name", text: "여권 영문이름 = 예약 일치 확인" },
  { group: "예약 및 서류", id: "pre_pdf", text: "항공권/숙소 바우처 PDF 저장" },
  { group: "예약 및 서류", id: "pre_ins", text: "여행자 보험 가입 완료" },
  { group: "예약 및 서류", id: "pre_map", text: "구글맵 오프라인 지도 다운로드" },
  { group: "예약 및 서류", id: "pre_tour", text: "🌺 투어 6개 카톡 예약 (완료 ✅)" },
  { group: "예약 및 서류", id: "pre_hotel", text: "허니문리조트 잔금 3,512,100원 (완료 ✅)" },
  { group: "결제 및 통신", id: "pre_usd", text: "달러 환전 (팁 현금 포함)" },
  { group: "결제 및 통신", id: "pre_card", text: "트래블카드 충전" },
  { group: "결제 및 통신", id: "pre_esim", text: "유심/eSIM/로밍 설정" },
  { group: "결제 및 통신", id: "pre_pay", text: "애플페이 등 컨택리스 결제 설정" },
  { group: "결제 및 통신", id: "pre_lic", text: "국내 운전면허증 (렌터카 시)" },
  { group: "출발 직전 집에서", id: "pre_trash", text: "쓰레기 비우기" },
  { group: "출발 직전 집에서", id: "pre_gas", text: "가스밸브·전열기구 확인" },
  { group: "출발 직전 집에서", id: "pre_win", text: "창문 잠금" },
  { group: "출발 직전 집에서", id: "pre_fridge", text: "냉장고 정리" },
];
const BAG_LIST = [
  { group: "필수", id: "bag_etkt", text: "항공권 E-ticket (KE051/052)" },
  { group: "필수", id: "bag_pass", text: "여권 / 여권 사본" },
  { group: "필수", id: "bag_esta", text: "ESTA 승인서 (출력·캡처)" },
  { group: "필수", id: "bag_money", text: "현금(달러) · 해외카드 · 트래블카드" },
  { group: "필수", id: "bag_vouch", text: "숙소·투어 예약 바우처" },
  { group: "필수", id: "bag_esim", text: "이심/유심/로밍" },
  { group: "필수", id: "bag_ins", text: "여행자 보험 증서" },
  { group: "세면도구", id: "bag_tooth", text: "칫솔·치약" },
  { group: "세면도구", id: "bag_wash", text: "샴푸·린스·바디워시" },
  { group: "세면도구", id: "bag_skin", text: "클렌징·기초화장품" },
  { group: "세면도구", id: "bag_sun", text: "선크림 (필수!)" },
  { group: "의류·잡화", id: "bag_sum", text: "여름옷·비치웨어" },
  { group: "의류·잡화", id: "bag_swim", text: "수영복·래시가드" },
  { group: "의류·잡화", id: "bag_aqua", text: "아쿠아슈즈·슬리퍼" },
  { group: "의류·잡화", id: "bag_hike", text: "운동화 (쿠알로아용)" },
  { group: "의류·잡화", id: "bag_hat", text: "모자·선글라스" },
  { group: "의류·잡화", id: "bag_outer", text: "얇은 겉옷 (별밤투어용)" },
  { group: "하와이 특화", id: "bag_plug", text: "미국 플러그 어댑터 (A타입, 110V)" },
  { group: "하와이 특화", id: "bag_bat", text: "보조배터리·충전 케이블" },
  { group: "하와이 특화", id: "bag_wp", text: "방수팩 (거북이 스노클링용)" },
  { group: "하와이 특화", id: "bag_med", text: "상비약 (멀미·소화·두통·밴드)" },
  { group: "하와이 특화", id: "bag_umb", text: "우산·우비 (스콜 대비)" },
  { group: "하와이 특화", id: "bag_jcb", text: "JCB 카드 (와이키키 트롤리 핑크라인 등)" },
  { group: "하와이 특화", id: "bag_costco", text: "코스트코 회원카드 (마트 갈 때)" },
  { group: "하와이 특화", id: "bag_intl_lic", text: "국제운전면허증 + 국내면허증 (렌트 시)" },
  { group: "하와이 특화", id: "bag_tumbler", text: "보냉 텀블러 (얼음물용)" },
];
const PICKS = [{"id":"foodland","cat":"food","area":"알라모아나","name":"푸드랜드 Ala Moana","desc":"포케 시식·포장 · 나초칩+김 쌈!","url":"https://maps.google.com/?cid=14950746271955171011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/foodland.jpg"},{"id":"nature","cat":"food","area":"와이키키","name":"natuRe Waikiki","desc":"프렌치 퓨전 × 하와이 · 테이스팅 코스","url":"https://maps.google.com/?cid=423487743411957223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/nature.jpg"},{"id":"barefoot","cat":"food","area":"와이키키","name":"Barefoot Beach Cafe","desc":"선셋 오션뷰 + 라이브 음악 (신행 데잇)","url":"https://maps.google.com/?cid=2899599266541279186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/barefoot.jpg"},{"id":"russcris","cat":"food","area":"와이키키","name":"루스크리스 스테이크","desc":"★4.5 · 와이키키 스테이크 (금 휴무 확인)","url":"https://maps.google.com/?cid=7196074406949628681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/russcris.jpg"},{"id":"wolfgang","cat":"food","area":"와이키키","name":"울프강 스테이크하우스","desc":"와이키키 · 하와이 3대 스테이크 · 시금치+고기 조합 굿, 해피아워 추천","url":"https://maps.google.com/?cid=6527396490845832396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/wolfgang.jpg"},{"id":"ono","cat":"food","area":"카파훌루","name":"오노 씨푸드 (Ono)","desc":"하와이 3대 포케 맛집","url":"https://maps.google.com/?cid=12136403318055948207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/ono.jpg"},{"id":"mebqq","cat":"food","area":"와이키키","name":"미 바비큐 (Me BBQ)","desc":"와이키키 한식 갈비·불고기","url":"https://maps.google.com/?cid=10295311678590671643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/mebqq.jpg"},{"id":"bluewater","cat":"food","area":"힐튼 빌리지","name":"블루워터 쉬림프","desc":"힐튼 빌리지 · 게다리·파인애플밥","url":"https://maps.google.com/?cid=1129443433784186389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/bluewater.jpg"},{"id":"rainbow","cat":"food","area":"카파훌루","name":"레인보우 드라이브인","desc":"오바마 로코모코 로컬 맛집","url":"https://maps.google.com/?cid=13073287690385342049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/rainbow.jpg"},{"id":"highwayinn","cat":"food","area":"카카아코","name":"하이웨이 인 카카아코","desc":"1947~ 하와이 가정식 라우라우","url":"https://maps.google.com/?cid=3848635144858568274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/highwayinn.jpg"},{"id":"nicos","cat":"food","area":"니미츠 하이웨이","name":"니코스 피어 38","desc":"참치 스테이크 (~$25)","url":"https://maps.google.com/?cid=15960676630194966753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/nicos.jpg"},{"id":"minas","cat":"food","area":"코올리나","name":"Mina's Fish House","desc":"코올리나(서쪽 차로) · 고급 해산물","url":"https://maps.google.com/?cid=12601192211580215039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/minas.jpg"},{"id":"yardhouse","cat":"food","area":"와이키키","name":"야드하우스 (Yard House)","desc":"포케나초(고수 빼기!)·트러플피자·생맥주 · 해피아워 노리기","url":"https://maps.google.com/?cid=11881004039529429627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/yardhouse.jpg"},{"id":"okdongsik","cat":"food","area":"알라모아나","name":"옥동식 호놀룰루","desc":"돼지곰탕·라드 돈카츠·김치 예술!","url":"https://maps.google.com/?cid=12138413232093259386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/okdongsik.jpg"},{"id":"pokefix","cat":"food","area":"와이키키","name":"Poke Fix Hawaii","desc":"도보 5분 · 오이소박이+김치 포케!","url":"https://maps.google.com/?cid=11983444870884837505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/pokefix.jpg"},{"id":"bozu","cat":"food","area":"매컬리","name":"Bozu Japanese","desc":"차 ~7분 · 스시·파스타·튀김 (현지 1위)","url":"https://maps.google.com/?cid=13598302023339785485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/bozu.jpg"},{"id":"bigwave","cat":"food","area":"노스쇼어","name":"빅웨이브 쉬림프","desc":"노스쇼어 갈릭 쉬림프 트럭","url":"https://maps.google.com/?cid=9146573037635094288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/bigwave.jpg"},{"id":"ilgelato","cat":"cafe","area":"와이키키","name":"IL Gelato Hawaii","desc":"와이키키 젤라토·아사이볼","url":"https://maps.google.com/?cid=359474225917226592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/ilgelato.jpg"},{"id":"sunrise","cat":"cafe","area":"와이키키","name":"The Sunrise Shack","desc":"와이키키 스무디·보울 (대추맛 호불호)","url":"https://maps.google.com/?cid=5023137130115732333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/sunrise.jpg"},{"id":"paicafe","cat":"cafe","area":"카파훌루","name":"Pai Cafe","desc":"스콘·커피·아사이볼 (작가 최애)","url":"https://maps.google.com/?cid=13692610945314218898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/paicafe.jpg"},{"id":"liliha","cat":"cafe","area":"릴리하","name":"릴리하 베이커리","desc":"코코 퍼프 · 포이 도넛","url":"https://maps.google.com/?cid=6895198183745287902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/liliha.jpg"},{"id":"morningglass","cat":"cafe","area":"마노아","name":"모닝 글라스 커피","desc":"마카로니 치즈 팬케이크 브런치","url":"https://maps.google.com/?cid=3401105805922842482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/morningglass.jpg"},{"id":"chadlous","cat":"cafe","area":"카일루아","name":"ChadLou's Coffee","desc":"동쪽 카일루아 커피 맛집","url":"https://maps.google.com/?cid=12916498555258686220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/chadlous.jpg"},{"id":"haleiwabowls","cat":"cafe","area":"노스쇼어","name":"할레이바 볼스","desc":"Blue majik bowl 아사이볼!","url":"https://maps.google.com/?cid=5798762846552878004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/haleiwabowls.jpg"},{"id":"aoki","cat":"cafe","area":"노스쇼어","name":"아오키 쉐이브 아이스","desc":"노스쇼어 (화 휴무) · 마*모토보다 굿","url":"https://maps.google.com/?cid=17400624591910081662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/aoki.jpg"},{"id":"paalaakai","cat":"cafe","area":"노스쇼어","name":"파알라 카이 베이커리","desc":"노스쇼어 로컬 · Snow puff!","url":"https://maps.google.com/?cid=8761008603759053760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/paalaakai.jpg"},{"id":"leonards","cat":"cafe","area":"카파훌루","name":"레오나즈 베이커리","desc":"말라사다(~$2 · 도넛 호불호 참고)","url":"https://maps.google.com/?cid=13387801996287121422&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/leonards.jpg"},{"id":"dole","cat":"cafe","area":"와히아와","name":"돌 플랜테이션","desc":"섬투어 코스 · 파인애플 아이스크림 · 한정판 태닝키티 인형","url":"https://maps.google.com/?cid=13816601823808857671&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/dole.jpg"},{"id":"konacoffee","cat":"cafe","area":"와이키키","name":"코나 커피 퍼베이어스","desc":"흑임자·오리지널 퀸아망 필수! 늦게 가도 보통 있음 · 초코 퀸아망은 오픈런 품절 주의","url":"https://maps.google.com/?cid=15002943773068307882&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/konacoffee.jpg"},{"id":"kaicoffee","cat":"cafe","area":"와이키키","name":"카이 커피 하와이","desc":"부드럽고 달달한 카이 라떼","url":"https://maps.google.com/?cid=2218827364013148909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/kaicoffee.jpg"},{"id":"islandvintage","cat":"cafe","area":"와이키키","name":"아일랜드 빈티지 커피","desc":"아사이볼 (양 넉넉·안 달아요) · 아일랜드 라떼·허니라떼도 맛있어요 · 체크인 전 추천","url":"https://maps.google.com/?cid=6689279817037696599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/islandvintage.jpg"},{"id":"alohhealth","cat":"cafe","area":"와이키키","name":"ALOH Health Bar","desc":"도보 5분 · 기본 아사이볼 & 쉐이크","url":"https://maps.google.com/?cid=10521065366708363261&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/alohhealth.jpg"},{"id":"zengelato","cat":"cafe","area":"카파훌루","name":"Zen Gelato & Bar","desc":"차 ~6분 · 일본식 디저트 & 호지차 라테","url":"https://maps.google.com/?cid=2107687155856833527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/zengelato.jpg"},{"id":"moni","cat":"shop","area":"와이키키","name":"Moni Honolulu (모니 호놀룰루)","desc":"하와이안 리락쿠마 · 선탠 에스더 버니 · 큐피 (~21시)","url":"https://maps.google.com/?cid=5074154487274762812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/moni.jpg"},{"id":"royalhawaiian","cat":"shop","area":"와이키키","name":"로열 하와이안 센터","desc":"알로하 키라(C동 1층 · 볼캡·에코백) · 키라 앤 미피 · 스투시","url":"https://maps.google.com/?cid=7043069535254741263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/royalhawaiian.jpg"},{"id":"abcstore","cat":"shop","area":"와이키키","name":"ABC 스토어","desc":"마카다미아 · 태닝키티 · 티 2장 $38 · 영수증 모으면 사은품!","url":"https://maps.google.com/?cid=10212893658261299568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/abcstore.jpg"},{"id":"patagonia","cat":"shop","area":"워드","name":"파타고니아 호놀룰루","desc":"로컬 한정 파탈로하 & 로고 티셔츠","url":"https://maps.google.com/?cid=14075562522066549625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/patagonia.jpg"},{"id":"alamoana","cat":"shop","area":"알라모아나","name":"알라모아나 센터 · MINISO Friends","desc":"하와이 한정 치이카와 태닝햄냥토 접이식 가방($14.99 · 소+대) · MINISO Friends 3층 · JCB 카드 제시 시 핑크 트롤리 무료","url":"https://maps.google.com/?cid=2485759521148761960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/alamoana.jpg"},{"id":"waikele","cat":"shop","area":"와이켈레","name":"와이켈레 프리미엄 아울렛","desc":"VIP 쿠폰북 가입하고 폴로·아울렛 쇼핑 (2일차 동부해안 투어 코스)","url":"https://maps.google.com/?cid=3861958412536870972&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/waikele.jpg"},{"id":"donquijote","cat":"shop","area":"알라모아나","name":"돈키호테 (돌)","desc":"돌 파인애플 젤리 · 간식 쟁임템","url":"https://maps.google.com/?cid=3642315749780583257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/donquijote.jpg"},{"id":"walmart","cat":"shop","area":"알라모아나","name":"월마트 · 타겟","desc":"대용량 비타민·타이레놀 · 미국 마트 향기템(도브×크럼블·eos) · 타겟 와이키키점도","url":"https://maps.google.com/?cid=1937747550280200518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA","img":"img/walmart.jpg"},{"id":"rubypoke","cat":"food","area":"와이키키","name":"루비 포케 (The Ruby Poke)","desc":"마구로 스팟 1분 거리 · 맛 비슷하고 훨씬 쾌적 (마구로 스팟은 비둘기 많음)","url":"https://maps.google.com/?cid=9391369733305221527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"pitstop","cat":"food","area":"와이키키","name":"Pit Stop 하와이","desc":"인스타 핫 치즈버거 · 비비큐+치즈 나눠 먹기 · 콜라 없음(아이스티 설탕 필수!)","url":"https://maps.google.com/?cid=17204485089385107963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"appetito","cat":"food","area":"와이키키","name":"아페티토 (Appetito)","desc":"미국 분위기 양식집 · 화덕 마르게리따+문어세비체+맥주","url":"https://maps.google.com/?cid=9414139706938666665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"paia","cat":"food","area":"와이키키","name":"파이아 피시마켓 (Paia)","desc":"현지인 인기지만 한국인 입맛엔 글쎄… (비추 메모)","url":"https://maps.google.com/?cid=6836534943146272597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"jigu","cat":"food","area":"와이키키","name":"이자카야 지구 (ZIGU)","desc":"분위기 좋은 이자카야 · 배는 안 차니 2차로 추천!","url":"https://maps.google.com/?cid=8587490282821014539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"han","cat":"food","area":"와이키키","name":"야키니쿠 HAN (Han no Daidokoro)","desc":"고기 땡길 때 추천하는 야끼니쿠","url":"https://maps.google.com/?cid=258086318178219866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"harumi","cat":"food","area":"와이키키","name":"이자카야 Harumi","desc":"저녁 후보 이자카야 · 로열 하와이안 애비뉴","url":"https://maps.google.com/?cid=18391168799631730074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"kuaaina","cat":"food","area":"할레이와","name":"쿠아아이나 샌드위치","desc":"테이크아웃해서 알리이 비치에서 피크닉","url":"https://maps.google.com/?cid=5240626232291258852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"pebbles","cat":"cafe","area":"노스쇼어 (할레이와)","name":"펩블스 음료 트럭 (Pebble)","desc":"지오반니 맞은편 하늘색 음료 트럭 · 새 없는 쾌적한 자리 (일요일 휴무)","url":"https://maps.google.com/?cid=10096852578362978398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"stussy","cat":"shop","area":"와이키키","name":"스투시 호놀룰루 (Stussy)","desc":"오픈런 · 9:30쯤 오픈 · 인당 3개 구매 제한","url":"https://maps.google.com/?cid=11540053567174590437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"honolulucookie","cat":"shop","area":"와이키키","name":"호놀룰루 쿠키 컴퍼니","desc":"와이키키 기념품 쿠키","url":"https://maps.google.com/?cid=2451106022314512967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"sephora","cat":"shop","area":"와이키키","name":"세포라 와이키키","desc":"와이키키 산책 코스 · 코스메틱 구경","url":"https://maps.google.com/?cid=18387033318525996934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"alo","cat":"shop","area":"와이키키","name":"ALO (알로 요가)","desc":"숙소 앞 · 요가복·레깅스 구경","url":"https://maps.google.com/?cid=15574409393572760578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"},{"id":"targetwaikiki","cat":"shop","area":"와이키키","name":"타겟 와이키키","desc":"와이키키 한복판 타겟 · 구경 추천","url":"https://maps.google.com/?cid=12750933683460089591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA"}];
