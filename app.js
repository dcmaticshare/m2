const $ = selector => document.querySelector(selector);

// Boten filteren op aantal personen. De boten zelf staan in index.html.
const boats = [...document.querySelectorAll('.boat')];
const party = $('#party');

function joinNames(names) {
  return names.length > 1 ? names.slice(0, -1).join(', ') + ' of ' + names.at(-1) : names[0];
}

function filterBoats() {
  const people = Number(party.value);
  const fitting = boats.filter(boat => Number(boat.dataset.max) >= people);
  boats.forEach(boat => { boat.hidden = !fitting.includes(boat); });
  $('#result').textContent = people
    ? `Met ${people} pas je in ${joinNames(fitting.map(boat => 'de ' + boat.dataset.name))}.`
    : '';
}
party.addEventListener('change', filterBoats);
filterBoats();

// Venster met details per boot
const dialog = $('#boat-dialog');

function openBoat(boat, url) {
  const photo = boat.querySelector('img');
  $('#dialog-image').src = photo.src;
  $('#dialog-image').alt = photo.alt;
  $('#dialog-image').className = photo.className;
  $('#dialog-title').textContent = boat.querySelector('h3').textContent;
  $('#dialog-text').textContent = boat.querySelector('.about').textContent;
  $('#dialog-specs').innerHTML = boat.querySelector('dl').innerHTML;
  $('#dialog-info').href = url;
  dialog.showModal();
}
$('#boats').addEventListener('click', event => {
  const link = event.target.closest('[data-details]');
  if (!link || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  openBoat(link.closest('.boat'), link.href);
});
$('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

// Vaarroute: 2 uur of langer
const routes = {
  short: 'Je vaart tot aan de brug van Daknam en terug. Goed voor een eerste keer. Wil je in Daknam nog iets gaan drinken, boek dan wat langer.',
  long: 'Voor Sinaai reken je minstens 3 uur, heen en terug. Je kunt er aanleggen bij het Keysershof om iets te eten. In Klein-Sinaai is de brug te laag en keer je om. Vaar je met de luxe sloep, hou dan rekening met de waterstand en de openingsuren van de bruggen.'
};
document.querySelectorAll('.route-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.route-tab').forEach(other => other.setAttribute('aria-pressed', String(other === tab)));
  $('.route-map').dataset.route = tab.dataset.route;
  $('#route-info').textContent = routes[tab.dataset.route];
}));

// Menu op mobiel
const menu = $('.menu');
const nav = $('#navigation');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
