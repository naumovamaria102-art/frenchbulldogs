const assetPrefix = document.body.dataset.assetPrefix || 'assets/';

const graduates = [
  { id: 'amelishka', name: 'Амелишка', city: null, image: 'amelishka.jpg', x: 9.6, y: 62.5 },
  { id: 'archi', name: 'Арчи', city: null, image: 'archi.jpg', x: 16.6, y: 64.4 },
  { id: 'buddy', name: 'Бадди', city: 'Кемерово', image: 'buddy.jpg', x: 40, y: 59 },
  { id: 'brungilda', name: 'Брунгильда', city: 'Москва', image: 'brungilda.jpg', x: 12.7, y: 57 },
  { id: 'bruce', name: 'Брюс', city: null, image: 'bruce.jpg', x: 20, y: 63 },
  { id: 'busya', name: 'Буся', city: null, image: 'busya.jpg', x: 33.8, y: 61.3 },
  { id: 'grantic-nikel', name: 'Грантик и Никель', city: 'Мурманская область', image: 'grantic-nikel.jpg', x: 10.7, y: 29.8 },
  { id: 'juna', name: 'Джуна', city: null, image: 'juna.jpg', x: 59, y: 57 },
  { id: 'zaychik', name: 'Зайчик', city: null, image: 'zaychik.jpg', x: 30, y: 62 },
  { id: 'ivory', name: 'Иворь', city: null, image: 'ivory.jpg', x: 47, y: 56 },
  { id: 'lana', name: 'Лана', city: null, image: 'lana.jpg', x: 22, y: 56 },
  { id: 'magic', name: 'Магия', city: null, image: 'magic.jpg', x: 10.4, y: 52 },
  { id: 'mona', name: 'Мона', city: 'Мурманская область', image: 'mona.jpg', x: 12, y: 32.2 },
  { id: 'ersinda', name: 'Эрсинда', city: 'Москва', image: 'ersinda.jpg', x: 15.2, y: 60.1 },
  { id: 'nikka', name: 'Никка', city: null, image: 'nikka.jpg', x: 56, y: 61 },
  { id: 'nyusya', name: 'Нюся', city: null, image: 'nyusya.jpg', x: 25, y: 53 },
  { id: 'oskar-larry', name: 'Оскар и Ларри', city: 'Екатеринбург', image: 'oskar-larry.jpg', x: 26, y: 58.2 },
  { id: 'persik', name: 'Персик', city: null, image: 'persik.jpg', x: 65, y: 56 },
  { id: 'sapphire', name: 'Сапфир', city: null, image: 'sapphire.jpg', x: 73, y: 60 },
  { id: 'svipi', name: 'Свипи', city: null, image: 'svipi.jpg', x: 51, y: 48 },
  { id: 'teodor', name: 'Теодор', city: null, image: 'teodor.jpg', x: 33.5, y: 65.5 },
  { id: 'teddy', name: 'Тэдди', city: null, image: 'teddy.jpg', x: 18, y: 60.2 },
  { id: 'teffi', name: 'Тэффи', city: null, image: 'teffi.jpg', x: 50, y: 41 },
  { id: 'khan', name: 'Хан', city: null, image: 'khan.jpg', x: 27, y: 63.8 },
  { id: 'sheldon', name: 'Шелдон', city: null, image: 'sheldon.jpg', x: 81, y: 57 },
  { id: 'sherliz', name: 'Шерлиз', city: null, image: 'sherliz.jpg', x: 37, y: 54.7 }
];

const clusters = [
  { id: 'north', title: 'Выпускники на севере', x: 11, y: 31, ids: ['grantic-nikel', 'mona'] },
  { id: 'west', title: 'Выпускники на западе карты', x: 12, y: 58, ids: ['amelishka', 'archi', 'brungilda', 'ersinda', 'magic'] },
  { id: 'central', title: 'Выпускники в центральной части карты', x: 26, y: 65, ids: ['bruce', 'teddy', 'khan', 'lana', 'nyusya', 'oskar-larry', 'zaychik', 'teodor'] },
  { id: 'siberia', title: 'Выпускники в Сибири', x: 40, y: 57, ids: ['busya', 'sherliz', 'buddy'] },
  { id: 'middle', title: 'Выпускники на маршруте', x: 55, y: 46, ids: ['teffi', 'svipi', 'nikka', 'juna', 'ivory'] },
  { id: 'east', title: 'Выпускники на востоке', x: 76, y: 58, ids: ['persik', 'sapphire', 'sheldon'] }
];

const byId = new Map(graduates.map((graduate) => [graduate.id, graduate]));
const points = document.getElementById('map-points');
const mapClusters = document.getElementById('map-clusters');
const graduateDialog = document.getElementById('graduate-dialog');
const graduateImage = document.getElementById('graduate-image');
const graduateName = document.getElementById('graduate-name');
const graduateCity = document.getElementById('graduate-city');
const graduatePicker = document.getElementById('graduate-picker');
const pickerTitle = document.getElementById('picker-title');
const pickerCopy = document.getElementById('picker-copy');
const graduateRail = document.getElementById('graduate-rail');
const contactSheet = document.getElementById('contact-sheet');
const navShell = document.querySelector('.nav-shell');
const menuToggle = document.querySelector('[data-menu-toggle]');

const graduatePhoto = (graduate) => `${assetPrefix}graduates/${graduate.image}`;
const countWord = (count) => `${count} ${count === 1 ? 'выпускник' : count < 5 ? 'выпускника' : 'выпускников'}`;

function closeMenu() {
  if (!navShell || !menuToggle) return;
  navShell.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

function openGraduate(id) {
  const graduate = byId.get(id);
  if (!graduate || !graduateDialog || !graduateImage || !graduateName || !graduateCity) return;

  graduateImage.src = graduatePhoto(graduate);
  graduateImage.alt = `${graduate.name}, выпускник питомника`;
  graduateName.textContent = graduate.name;
  graduateCity.textContent = graduate.city || '';
  graduateCity.hidden = !graduate.city;

  if (!graduateDialog.open) graduateDialog.showModal();
}

function openPicker(cluster) {
  if (!graduatePicker || !pickerTitle || !pickerCopy || !graduateRail) return;

  pickerTitle.textContent = cluster.title;
  pickerCopy.textContent = `Здесь ${countWord(cluster.ids.length)}. Выберите фотографию, чтобы познакомиться.`;
  graduateRail.replaceChildren();

  cluster.ids.forEach((id) => {
    const graduate = byId.get(id);
    if (!graduate) return;
    const button = document.createElement('button');
    const image = document.createElement('img');
    const name = document.createElement('span');
    const location = document.createElement('small');

    button.type = 'button';
    button.className = 'graduate-choice';
    button.setAttribute('aria-label', `Открыть выпускника: ${graduate.name}`);
    image.src = graduatePhoto(graduate);
    image.alt = '';
    image.width = 320;
    image.height = 320;
    name.textContent = graduate.name;
    location.textContent = graduate.city || 'Выпускник питомника';
    button.append(image, name, location);
    button.addEventListener('click', () => {
      graduatePicker.close();
      window.requestAnimationFrame(() => openGraduate(graduate.id));
    });
    graduateRail.append(button);
  });

  if (!graduatePicker.open) graduatePicker.showModal();
}

if (points && mapClusters) {
  graduates.forEach((graduate) => {
    const point = document.createElement('button');
    point.type = 'button';
    point.className = 'graduate-point';
    point.style.setProperty('--x', `${graduate.x}%`);
    point.style.setProperty('--y', `${graduate.y}%`);
    point.setAttribute('aria-label', `Открыть фотографию: ${graduate.name}${graduate.city ? `, ${graduate.city}` : ''}`);
    point.addEventListener('click', () => openGraduate(graduate.id));
    points.append(point);
  });

  clusters.forEach((cluster) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-cluster';
    button.style.setProperty('--x', `${cluster.x}%`);
    button.style.setProperty('--y', `${cluster.y}%`);
    button.setAttribute('aria-label', `Открыть: ${cluster.title}, ${countWord(cluster.ids.length)}`);
    button.textContent = cluster.ids.length;
    button.addEventListener('click', () => openPicker(cluster));
    mapClusters.append(button);
  });
}

document.querySelectorAll('[data-contact-sheet]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (contactSheet && !contactSheet.open) contactSheet.showModal();
  });
});

document.querySelectorAll('[data-dialog-close]').forEach((button) => {
  button.addEventListener('click', () => graduateDialog?.close());
});
document.querySelectorAll('[data-picker-close]').forEach((button) => {
  button.addEventListener('click', () => graduatePicker?.close());
});
document.querySelectorAll('[data-contact-close]').forEach((button) => {
  button.addEventListener('click', () => contactSheet?.close());
});

[graduateDialog, graduatePicker, contactSheet].forEach((dialog) => {
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

menuToggle?.addEventListener('click', () => {
  const isOpen = navShell?.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
});
document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', closeMenu));
