const assetPrefix = document.body.dataset.assetPrefix || 'assets/';

const graduates = [
  { id: 'amelishka', name: 'Амелишка', city: null, image: 'amelishka.jpg' },
  { id: 'archi', name: 'Арчи', city: null, image: 'archi.jpg' },
  { id: 'buddy', name: 'Бадди', city: 'Кемерово', image: 'buddy.jpg' },
  { id: 'brungilda', name: 'Брунгильда', city: 'Москва', image: 'brungilda.jpg' },
  { id: 'bruce', name: 'Брюс', city: null, image: 'bruce.jpg' },
  { id: 'busya', name: 'Буся', city: null, image: 'busya.jpg' },
  { id: 'grantic-nikel', name: 'Грантик и Никель', city: 'Мурманская область', image: 'grantic-nikel.jpg' },
  { id: 'juna', name: 'Джуна', city: null, image: 'juna.jpg' },
  { id: 'zaychik', name: 'Зайчик', city: null, image: 'zaychik.jpg' },
  { id: 'ivory', name: 'Иворь', city: null, image: 'ivory.jpg' },
  { id: 'lana', name: 'Лана', city: null, image: 'lana.jpg' },
  { id: 'magic', name: 'Магия', city: null, image: 'magic.jpg' },
  { id: 'mona', name: 'Мона', city: 'Мурманская область', image: 'mona.jpg' },
  { id: 'ersinda', name: 'Эрсинда', city: 'Москва', image: 'ersinda.jpg' },
  { id: 'nikka', name: 'Никка', city: null, image: 'nikka.jpg' },
  { id: 'nyusya', name: 'Нюся', city: null, image: 'nyusya.jpg' },
  { id: 'oskar-larry', name: 'Оскар и Ларри', city: 'Екатеринбург', image: 'oskar-larry.jpg' },
  { id: 'persik', name: 'Персик', city: null, image: 'persik.jpg' },
  { id: 'sapphire', name: 'Сапфир', city: null, image: 'sapphire.jpg' },
  { id: 'svipi', name: 'Свипи', city: null, image: 'svipi.jpg' },
  { id: 'teodor', name: 'Теодор', city: null, image: 'teodor.jpg' },
  { id: 'teddy', name: 'Тэдди', city: null, image: 'teddy.jpg' },
  { id: 'teffi', name: 'Тэффи', city: null, image: 'teffi.jpg' },
  { id: 'khan', name: 'Хан', city: null, image: 'khan.jpg' },
  { id: 'sheldon', name: 'Шелдон', city: null, image: 'sheldon.jpg' },
  { id: 'sherliz', name: 'Шерлиз', city: null, image: 'sherliz.jpg' }
];

// Each unnamed stop is a spot on a schematic route, not a reported address.
const stops = [
  [135,354,0],[171,306,1],[214,252,3,13],[267,204,4],[306,162,5],
  [348,117,6,12],[373,193,7],[326,235,8],[290,298,9],[365,351,16],
  [414,300,10],[466,347,11],[492,408,14],[543,437,2],[570,369,15],
  [624,322,17],[686,380,18],[753,414,19],[796,345,20],[738,286,21],
  [804,234,22],[869,290,23],[924,229,24],[966,150,25]
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const nav = $('header');
const menu = $('.menu');
function toggleMenu(show) {
  nav.classList.toggle('expanded', show);
  menu.setAttribute('aria-expanded', String(show));
  menu.textContent = show ? 'Закрыть' : 'Меню';
}
menu.onclick = () => toggleMenu(!nav.classList.contains('expanded'));
document.addEventListener('click', event => {
  if (event.target !== menu) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('expanded')) {
    toggleMenu(false);
    menu.focus();
  }
});
all('[data-contact]').forEach(button => button.onclick = () => $('#contact-sheet').showModal());
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = e => {
    const rect = dialog.getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  };
});
const viewer = $('#viewer');
const photo = $('.picture img');
const album = all('[data-photo]').map(button => ({
  name:button.querySelector('img').alt, src:button.querySelector('img').src
}));
const homes = stops.flatMap(stop => stop.slice(2).map(i => graduates[i]));
let gallery, current;
function show(items, index) {
  gallery = items;
  current = (index + gallery.length) % gallery.length;
  const item = gallery[current];
  photo.style.visibility = 'hidden';
  photo.onload = () => { photo.style.visibility = 'visible'; };
  photo.onerror = () => { photo.alt = 'Не удалось загрузить фото. Откройте снимок ещё раз.'; photo.style.visibility = 'visible'; };
  photo.alt = item.name;
  photo.src = item.src || assetPrefix + 'graduates/' + item.image;
  if (photo.complete && photo.naturalWidth) photo.style.visibility = 'visible';
  $('#name').textContent = item.name;
  $('#city').textContent = item.city || (item.src ? 'Из архива питомника' : '');
  if (!viewer.open) viewer.showModal();
}
all('[data-photo]').forEach((btn, i) => btn.onclick = () => show(album,i));
all('[data-step]').forEach(btn => btn.onclick = () => show(gallery,current+Number(btn.dataset.step)));
viewer.onkeydown = event => {
  if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') show(gallery,current+(event.key === 'ArrowLeft' ? -1 : 1));
};
let startX;
viewer.addEventListener('touchstart', e => { startX = e.touches[0].clientX; },{passive:true});
viewer.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX-startX;
  if (Math.abs(dx)>55) show(gallery,current-Math.sign(dx));
},{passive:true});
$('[data-browse]').onclick = () => show(homes,0);
const stage = $('.pan'), land = $('.land'), path = $('#track'), train = $('#locomotive');
const route = stops.map(([x,y,...ids],i) => {
  const button = document.createElement('button');
  const dog = graduates[ids[0]];
  button.type = 'button';
  button.className = 'stop';
  button.style.left = x/12+'%';
  button.style.top = y/6+'%';
  button.setAttribute('aria-label',[dog.city,...ids.map(id=>graduates[id].name)].filter(Boolean).join(', '));
  if (dog.city) {
    button.classList.add('named');
    const label = document.createElement('span');
    label.textContent = dog.city;
    button.append(label);
    const city = document.createElement('button');
    city.textContent = dog.city;
    city.onclick = () => show(homes,homes.indexOf(dog));
    $('.cities').append(city);
  }
  button.onclick = () => show(homes,homes.indexOf(dog));
  $('.stations').append(button);
  if (!i) return 'M'+x+' '+y;
  const [a,b] = stops[i-1], [c,d] = stops[i-2] || stops[0], [f,g] = stops[i+1] || stops[i];
  return 'C'+[a+(x-c)*.18,b+(y-d)*.18,x-(f-a)*.18,y-(g-b)*.18,x,y].join(' ');
});
all('.rail > path').forEach(line => line.setAttribute('d',route.join(' ')));
const length = path.getTotalLength(), pause = $('[data-pause]'), zoom = $('[data-zoom]');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = preference.matches, visible = false, previous = 0, distance = length * .41, sign = 1, direction = 1, frame;
function move() {
  const p = path.getPointAtLength(distance);
  const ahead = path.getPointAtLength(Math.min(length,distance+2));
  if(Math.abs(ahead.x-p.x)>.15) sign = (ahead.x>p.x ? 1 : -1) * direction;
  const scale = land.offsetWidth < 650 ? 1.65 : 1;
  const lift = scale * 5;
  train.setAttribute('transform','translate('+p.x+' '+(p.y-lift)+') scale('+(scale*sign)+' '+scale+')');
}
function tick(time) {
  if (previous) distance += direction * Math.min(time-previous,80)*.022;
  if (distance >= length || distance <= 0) {
    distance = Math.min(length,Math.max(0,distance));
    direction *= -1;
  }
  previous = time;
  move();
  frame = requestAnimationFrame(tick);
}
function play() {
  cancelAnimationFrame(frame);
  previous = 0;
  pause.textContent = paused ? 'Запустить поезд' : 'Остановить поезд';
  const moving = visible && !paused && !document.hidden && !$('dialog[open]');
  land.classList.toggle('moving',moving);
  if (moving) frame = requestAnimationFrame(tick);
}
new ResizeObserver(move).observe(land);
move();
pause.onclick = () => { paused = !paused; play(); };
preference.addEventListener('change', () => {paused = preference.matches; play();});
new IntersectionObserver(entries => {visible = entries[0].isIntersecting; play();}).observe(stage);
const dialogState = new MutationObserver(play);
all('dialog').forEach(d => dialogState.observe(d,{attributes:true,attributeFilter:['open']}));
document.addEventListener('visibilitychange',play);
zoom.onclick = () => {
  const centre = (stage.scrollLeft + stage.clientWidth/2)/land.offsetWidth;
  const large = land.classList.toggle('large');
  zoom.textContent = large ? 'Вся карта' : 'Увеличить карту';
  stage.scrollLeft = large && stage.clientWidth < 740 ? 0 : centre * land.offsetWidth - stage.clientWidth/2;
};
