// data.json 대신 내부 변수로 대체 (실제 파일 불러올 땐 fetch 사용)
const data = [
  { "id": 1, "name": "JavaScript", "desc": "Programming language" },
  { "id": 2, "name": "HTML", "desc": "Markup language" },
  { "id": 3, "name": "CSS", "desc": "Style sheet language" },
  { "id": 4, "name": "React", "desc": "UI library" },
  { "id": 5, "name": "Node.js", "desc": "JavaScript runtime" },
  { "id": 6, "name": "Vue.js", "desc": "Progressive JavaScript framework" },
  { "id": 7, "name": "Angular", "desc": "TypeScript-based web app framework" },
  { "id": 8, "name": "TypeScript", "desc": "Typed superset of JavaScript" },
  { "id": 9, "name": "Sass", "desc": "CSS preprocessor" },
  { "id": 10, "name": "Webpack", "desc": "Module bundler" },
  { "id": 11, "name": "Babel", "desc": "JavaScript compiler" },
  { "id": 12, "name": "Git", "desc": "Version control system" },
  { "id": 13, "name": "Docker", "desc": "Container platform" },
  { "id": 14, "name": "GraphQL", "desc": "API query language" },
  { "id": 15, "name": "Jest", "desc": "JavaScript testing framework" }
];

const STORAGE_KEY = 'favoriteItems';
let favoriteState = {};

function loadFavoriteState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      favoriteState = JSON.parse(saved);
    } catch {
      favoriteState = {};
    }
  }
}

function saveFavoriteState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteState));
}

function toggleFavorite(id, button) {
  const isFav = favoriteState[id];
  if (isFav) {
    delete favoriteState[id];
    button.classList.remove('active');
    button.textContent = '☆';
  } else {
    favoriteState[id] = true;
    button.classList.add('active');
    button.textContent = '★';
  }
  saveFavoriteState();
}

function renderList() {
  const listEl = document.getElementById('item-list');
  listEl.innerHTML = '';

  data.forEach(item => {
    const li = document.createElement('li');

    const infoDiv = document.createElement('div');
    infoDiv.classList.add('item-info');

    const nameDiv = document.createElement('div');
    nameDiv.classList.add('item-name');
    nameDiv.textContent = item.name;

    const descDiv = document.createElement('div');
    descDiv.classList.add('item-desc');
    descDiv.textContent = item.desc;

    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(descDiv);

    const favBtn = document.createElement('button');
    favBtn.classList.add('favorite-btn');

    if (favoriteState[item.id]) {
      favBtn.classList.add('active');
      favBtn.textContent = '★';
    } else {
      favBtn.textContent = '☆';
    }

    favBtn.addEventListener('click', () => {
      toggleFavorite(item.id, favBtn);
    });

    li.appendChild(infoDiv);
    li.appendChild(favBtn);

    listEl.appendChild(li);
  });
}

loadFavoriteState();
renderList();
