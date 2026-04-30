const data = [
  {
    name: "몽탄",
    category: "korean",
    image: "images/mongtan.jpg",
    menu: "우대갈비",
    desc: "웨이팅 필수",
    floor: "B1",
    rating: 4.8,
    popularity: 95
  },
  {
    name: "한일관",
    category: "korean",
    image: "images/hanilkwan.jpg",
    menu: "불고기",
    desc: "전통 한식",
    floor: "6F",
    rating: 4.5,
    popularity: 80
  },
  {
    name: "호우섬",
    category: "chinese",
    image: "images/housum.jpg",
    menu: "딤섬",
    desc: "홍콩식",
    floor: "B1",
    rating: 4.6,
    popularity: 85
  },
  {
    name: "다운타우너",
    category: "western",
    image: "images/downtowner.jpg",
    menu: "버거",
    desc: "수제버거",
    floor: "B1",
    rating: 4.7,
    popularity: 90
  },
  {
    name: "이탈리",
    category: "western",
    image: "images/eataly.jpg",
    menu: "파스타",
    desc: "이탈리안",
    floor: "6F",
    rating: 4.4,
    popularity: 75
  },
  {
    name: "노티드",
    category: "dessert",
    image: "images/knotted.jpg",
    menu: "도넛",
    desc: "디저트",
    floor: "B1",
    rating: 4.7,
    popularity: 92
  },
  {
    name: "블루보틀",
    category: "dessert",
    image: "images/bluebottle.jpg",
    menu: "콜드브루",
    desc: "커피",
    floor: "5F",
    rating: 4.6,
    popularity: 88
  }
];

const container = document.getElementById("container");
const top3Div = document.getElementById("top3");

// 카드 생성
function createCard(item, isTop=false) {
  const card = document.createElement("div");
  card.className = "card";
  if (isTop) card.classList.add("top");

  card.innerHTML = `
    <img src="${item.image}">
    <div class="card-content">
      <h3>${item.name}</h3>
      <p>대표메뉴: ${item.menu}</p>
      <p>위치: ${item.floor}</p>
      <p>${item.desc}</p>
    </div>
  `;

  return card;
}

// 추천 알고리즘 (핵심)
function getTop3(list) {
  return list
    .sort((a, b) => (b.popularity + b.rating*10) - (a.popularity + a.rating*10))
    .slice(0, 3);
}

// 렌더링
function render(list) {
  container.innerHTML = "";
  top3Div.innerHTML = "";

  // TOP3
  const top3 = getTop3([...list]);
  top3.forEach(item => {
    top3Div.appendChild(createCard(item, true));
  });

  // 전체
  list.forEach(item => {
    container.appendChild(createCard(item));
  });
}

// 필터
function filterCategory(category) {
  if (category === "all") {
    render(data);
  } else {
    const filtered = data.filter(i => i.category === category);
    render(filtered);
  }
}

// 초기 실행
render(data);