// ------------------------------------------------------------------
// 1) 데이터: 나라별 커버 사진 + 갤러리 사진 목록
//    실제 사진으로 바꾸려면 아래 url 값만 본인 사진 경로로 교체하면 됩니다.
//    예: cover: 'assets/korea-cover.jpg', photos: ['assets/korea-01.jpg', ...]
// ------------------------------------------------------------------
function buildPhotos(seed, count){
  const arr = [];
  for(let i = 1; i <= count; i++){
    arr.push(`https://picsum.photos/seed/${seed}${i}/900/1150`);
  }
  return arr;
}

const countries = {
  korea: {
    label: 'Korea',
    cover: 'https://picsum.photos/seed/korea-cover/1600/1000',
    photos: buildPhotos('korea', 12)
  },
  bali: {
    label: 'Bali',
    cover: 'https://picsum.photos/seed/bali-cover/1600/1000',
    photos: buildPhotos('bali', 12)
  },
  japan: {
    label: 'Japan',
    cover: 'https://picsum.photos/seed/japan-cover/1600/1000',
    photos: buildPhotos('japan', 12)
  }
};

const PER_PAGE = 6;

const state = {
  country: 'korea',
  page: 0
};

// ------------------------------------------------------------------
// 2) 엘리먼트 참조
// ------------------------------------------------------------------
const heroImage    = document.getElementById('heroImage');
const heroCountry   = document.getElementById('heroCountry');
const heroCount     = document.getElementById('heroCount');
const galleryTitle  = document.getElementById('galleryTitle');
const galleryMeta   = document.getElementById('galleryMeta');
const galleryGrid   = document.getElementById('galleryGrid');
const pageCount     = document.getElementById('pageCount');
const prevBtn       = document.getElementById('prevBtn');
const nextBtn       = document.getElementById('nextBtn');
const navItems      = document.querySelectorAll('.nav-item');
const gallery = document.querySelector('.gallery');

// ------------------------------------------------------------------
// 3) 렌더링
// ------------------------------------------------------------------
function pad(n){ return String(n).padStart(2, '0'); }

function renderHero(){
  const data = countries[state.country];
  heroImage.classList.remove('is-visible');

  // 이미지 로드 후 페이드인
  const tmp = new Image();
  tmp.onload = () => {
    heroImage.src = data.cover;
    requestAnimationFrame(() => heroImage.classList.add('is-visible'));
  };
  tmp.src = data.cover;

  heroCountry.textContent = data.label;
  heroCount.textContent = `${data.photos.length} photos`;
}

function renderGallery(){
  const data = countries[state.country];
  const totalPages = Math.ceil(data.photos.length / PER_PAGE);
  const start = state.page * PER_PAGE;
  const pagePhotos = data.photos.slice(start, start + PER_PAGE);

  galleryTitle.textContent = data.label;
  galleryMeta.textContent = `Page ${pad(state.page + 1)} of ${pad(totalPages)}`;
  pageCount.textContent = `${pad(state.page + 1)} / ${pad(totalPages)}`;

  prevBtn.disabled = state.page === 0;
  nextBtn.disabled = state.page >= totalPages - 1;

  galleryGrid.innerHTML = '';
  pagePhotos.forEach((src, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    const img = document.createElement('img');
    img.src = src;
    img.alt = `${data.label} photo ${start + i + 1}`;
    item.appendChild(img);
    galleryGrid.appendChild(item);

    // 순차적으로 살짝 지연되며 나타나는 효과
    setTimeout(() => item.classList.add('is-visible'), i * 60);
  });
}

function render(){
  renderHero();
  renderGallery();
}

// ------------------------------------------------------------------
// 4) 이벤트
// ------------------------------------------------------------------
/*
navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    state.country = item.dataset.country;
    state.page = 0;
    render();
  });
});
*/

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');

    state.country = item.dataset.country;
    state.page = 0;
    render();

    // 갤러리로 이동
    gallery.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

prevBtn.addEventListener('click', () => {
  if(state.page > 0){
    state.page--;
    renderGallery();
  }
});

nextBtn.addEventListener('click', () => {
  const totalPages = Math.ceil(countries[state.country].photos.length / PER_PAGE);
  if(state.page < totalPages - 1){
    state.page++;
    renderGallery();
  }
});

// ------------------------------------------------------------------
// 5) 초기 렌더
// ------------------------------------------------------------------
render();
