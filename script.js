// DAD - Doctor On Doorstep: javascript for all pages
// Each part first checks that its element exists on the page (not null),
// because every page uses the same script.js file.

document.body.classList.add('js-on');

// ---------- promo strip close button ----------
const promoBar = document.querySelector('#promo-bar');
const closePromo = document.querySelector('#close-promo');

if (closePromo !== null) {
  closePromo.addEventListener('click', function () {
    promoBar.classList.add('hidden');
  });
}

// ---------- phone menu ----------
const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', function () {
  mainNav.classList.toggle('open');
});

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener('click', function () {
    mainNav.classList.remove('open');
  });
}

// ---------- header shadow and scroll reveal ----------
const siteHeader = document.querySelector('#site-header');
const revealItems = document.querySelectorAll('.reveal');

function onScroll() {
  if (window.scrollY > 10) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }

  for (let i = 0; i < revealItems.length; i++) {
    const top = revealItems[i].getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      revealItems[i].classList.add('visible');
    }
  }
}

window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();

// ---------- live status (changes with the time of day) ----------
const liveStatus = document.querySelector('#live-status');

if (liveStatus !== null) {
  const hour = new Date().getHours();
  if (hour >= 22 || hour < 6) {
    liveStatus.textContent = 'Open now, 24 hours. It is night, so the doctor may take a little longer to reach you.';
  } else {
    liveStatus.textContent = 'Open now, 24 hours. Call or WhatsApp us and we will fix a time for you.';
  }
}

// ---------- language switch: English, Telugu, Hindi ----------
const langButtons = document.querySelectorAll('.lang-btn');
const translatable = document.querySelectorAll('.tr');

// asks Google Translate to translate the rest of the page (it loads a little late, so we try a few times)
function applyGoogle(lang) {
  if (lang === 'en') {
    document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  } else {
    document.cookie = 'googtrans=/en/' + lang + '; path=/';
  }
  let tries = 0;
  const timer = setInterval(function () {
    const combo = document.querySelector('.goog-te-combo');
    tries++;
    if (combo !== null) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
      clearInterval(timer);
    } else if (tries > 20) {
      clearInterval(timer);
    }
  }, 500);
}

function setLanguage(lang) {
  for (let i = 0; i < translatable.length; i++) {
    const item = translatable[i];
    if (item.getAttribute('data-en') === null) {
      item.setAttribute('data-en', item.innerHTML);
    }
    if (lang === 'en') {
      item.innerHTML = item.getAttribute('data-en');
    } else {
      const text = item.getAttribute('data-' + lang);
      if (text !== null) {
        item.innerHTML = text;
      }
    }
  }

  for (let j = 0; j < langButtons.length; j++) {
    if (langButtons[j].getAttribute('data-lang') === lang) {
      langButtons[j].classList.add('active-lang');
    } else {
      langButtons[j].classList.remove('active-lang');
    }
  }

  document.documentElement.setAttribute('lang', lang);
  applyGoogle(lang);

  try {
    localStorage.setItem('dad-lang', lang);
  } catch (error) {
    // storage is not available, so the choice is just not remembered
  }
}

for (let i = 0; i < langButtons.length; i++) {
  langButtons[i].addEventListener('click', function (e) {
    setLanguage(e.currentTarget.getAttribute('data-lang'));
  });
}

try {
  const savedLang = localStorage.getItem('dad-lang');
  if (savedLang === 'te' || savedLang === 'hi') {
    setLanguage(savedLang);
  }
} catch (error) {
  // storage is not available
}

// ---------- typewriter line in the hero (home page) ----------
const sentences = ['Dogs and cats', 'Cows and farm animals', 'Birds and exotic pets', 'Senior pets', 'Vaccinations and blood tests'];
let sentenceCounter = 0;
let charCounter = 0;
const typedAnimal = document.querySelector('#typed-animal');
const typeCursor = document.querySelector('#type-cursor');

function toggleCursor() {
  typeCursor.classList.toggle('hidden');
}

function addCharacters() {
  const sentence = sentences[sentenceCounter];
  if (charCounter < sentence.length) {
    typedAnimal.textContent += sentence[charCounter];
    charCounter++;
    setTimeout(addCharacters, 90);
  } else {
    setTimeout(removeCharacters, 1800);
  }
}

function removeCharacters() {
  if (charCounter > 0) {
    typedAnimal.textContent = typedAnimal.textContent.slice(0, -1);
    charCounter--;
    setTimeout(removeCharacters, 30);
  } else {
    sentenceCounter = (sentenceCounter + 1) % sentences.length;
    setTimeout(addCharacters, 300);
  }
}

function startAnimation() {
  if (typedAnimal !== null) {
    setInterval(toggleCursor, 500);
    addCharacters();
  }
}

document.addEventListener('DOMContentLoaded', startAnimation);

// ---------- area checker (home page) ----------
// each area has an English, Telugu and Hindi name. To add an area, add one more line.
const areas = [
  ['rajendranagar', 'రాజేంద్రనగర్', 'राजेंद्रनगर'],
  ['attapur', 'అత్తాపూర్', 'अत्तापुर'],
  ['mehdipatnam', 'మెహదీపట్నం', 'मेहदीपट्टनम'],
  ['tolichowki', 'టోలిచౌకి', 'टोलीचौकी'],
  ['gachibowli', 'గచ్చిబౌలి', 'गचीबौली'],
  ['kondapur', 'కొండాపూర్', 'कोंडापुर'],
  ['madhapur', 'మాదాపూర్', 'माधापुर'],
  ['hitech city', 'హైటెక్ సిటీ', 'हाईटेक सिटी'],
  ['manikonda', 'మణికొండ', 'मणिकोंडा'],
  ['banjara hills', 'బంజారాహిల్స్', 'बंजारा हिल्स'],
  ['jubilee hills', 'జూబ్లీహిల్స్', 'जुबली हिल्स'],
  ['ameerpet', 'అమీర్‌పేట్', 'अमीरपेट'],
  ['kukatpally', 'కూకట్‌పల్లి', 'कूकटपल्ली'],
  ['secunderabad', 'సికింద్రాబాద్', 'सिकंदराबाद'],
  ['begumpet', 'బేగంపేట్', 'बेगमपेट'],
  ['dilsukhnagar', 'దిల్‌సుఖ్‌నగర్', 'दिलसुखनगर'],
  ['uppal', 'ఉప్పల్', 'उप्पल'],
  ['miyapur', 'మియాపూర్', 'मियापुर'],
  ['film nagar', 'ఫిల్మ్ నగర్', 'फिल्म नगर'],
  ['shamshabad', 'శంషాబాద్', 'शमशाबाद']
];

const areaMessages = {
  empty: {
    en: 'Please type your area first.',
    te: 'ముందు మీ ఏరియా పేరు టైప్ చేయండి.',
    hi: 'पहले अपने एरिया का नाम लिखिए।'
  },
  found: {
    en: 'Good news! We visit your area. Call or WhatsApp us to fix a time.',
    te: 'శుభవార్త! మేము మీ ఏరియాకి వస్తాము. టైమ్ ఫిక్స్ చేయడానికి కాల్ లేదా WhatsApp చేయండి.',
    hi: 'अच्छी खबर! हम आपके एरिया में आते हैं। समय तय करने के लिए कॉल या WhatsApp करें।'
  },
  notfound: {
    en: 'Please do not worry. We could not find your area in our list yet, but we may still be able to come. Call or WhatsApp us on 70952 83877 or 80082 15050 and we will help you.',
    te: 'కంగారు పడకండి. మీ ఏరియా మా లిస్ట్‌లో ఇంకా కనపడలేదు, కానీ మేము ఇంకా రాగలము. 70952 83877 లేదా 80082 15050 కి కాల్ లేదా WhatsApp చేయండి, మేము సహాయం చేస్తాము.',
    hi: 'चिंता मत कीजिए। आपका एरिया अभी हमारी लिस्ट में नहीं मिला, लेकिन हो सकता है हम फिर भी आ सकें। 70952 83877 या 80082 15050 पर कॉल या WhatsApp करें, हम मदद करेंगे।'
  }
};

const areaInput = document.querySelector('#area-input');
const checkAreaBtn = document.querySelector('#check-area-btn');
const areaResult = document.querySelector('#area-result');
const areaLangBox = document.querySelector('#area-lang');
let areaKind = '';
let areaLang = 'en';

function showAreaMessage() {
  if (areaKind !== '') {
    areaResult.textContent = areaMessages[areaKind][areaLang];
  }
  if (areaLangBox !== null) {
    const buttons = areaLangBox.querySelectorAll('button');
    for (let i = 0; i < buttons.length; i++) {
      if (buttons[i].getAttribute('data-l') === areaLang) {
        buttons[i].classList.add('active-lang');
      } else {
        buttons[i].classList.remove('active-lang');
      }
    }
  }
}

function checkArea() {
  const typed = areaInput.value.trim().toLowerCase();

  // if the area is typed in Telugu or Hindi letters, answer in that language
  if (/[ఀ-౿]/.test(typed)) {
    areaLang = 'te';
  } else if (/[ऀ-ॿ]/.test(typed)) {
    areaLang = 'hi';
  }

  if (typed === '') {
    areaKind = 'empty';
    showAreaMessage();
    return;
  }

  let found = false;
  for (let i = 0; i < areas.length; i++) {
    for (let j = 0; j < 3; j++) {
      if (areas[i][j].toLowerCase().indexOf(typed) !== -1) {
        found = true;
      }
    }
  }

  if (found) {
    areaKind = 'found';
  } else {
    areaKind = 'notfound';
  }
  showAreaMessage();
}

if (checkAreaBtn !== null) {
  checkAreaBtn.addEventListener('click', checkArea);
  areaLangBox.addEventListener('click', function (e) {
    if (e.target.tagName === 'BUTTON') {
      areaLang = e.target.getAttribute('data-l');
      showAreaMessage();
    }
  });
}

// ---------- services page: filter by animal ----------
const filterBar = document.querySelector('#species-filter-bar');
const serviceCards = document.querySelectorAll('#services-grid .service-card');

if (filterBar !== null) {
  filterBar.addEventListener('click', function (e) {
    if (!e.target.classList.contains('filter-btn')) {
      return;
    }

    const chosen = e.target.getAttribute('data-species');
    const buttons = document.querySelectorAll('.filter-btn');
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove('active-filter');
    }
    e.target.classList.add('active-filter');

    for (let j = 0; j < serviceCards.length; j++) {
      const species = serviceCards[j].getAttribute('data-species');
      if (species.indexOf(chosen) !== -1) {
        serviceCards[j].classList.remove('hidden');
      } else {
        serviceCards[j].classList.add('hidden');
      }
    }
  });
}

// ---------- services page: visit cost estimator ----------
const estimator = document.querySelector('#estimator');
const petCount = document.querySelector('#pet-count');

function calculateCost() {
  const visitFee = parseInt(document.querySelector('input[name="visit-type"]:checked').value);
  let animals = parseInt(petCount.value);
  if (isNaN(animals) || animals < 1) {
    animals = 1;
  }

  // each extra animal in the same visit gets 20% off the visit fee
  const extraAnimalFee = Math.round(visitFee * 0.8);
  const extraAnimals = (animals - 1) * extraAnimalFee;

  const ticked = document.querySelectorAll('.est-addon:checked');
  let addOnTotal = 0;
  for (let i = 0; i < ticked.length; i++) {
    addOnTotal += parseInt(ticked[i].value);
  }
  const addOns = addOnTotal * animals;
  const total = visitFee + extraAnimals + addOns;

  document.querySelector('#bill-visit').textContent = `Rs. ${visitFee}`;
  document.querySelector('#bill-extra').textContent = `Rs. ${extraAnimals}`;
  document.querySelector('#bill-services').textContent = `Rs. ${addOns}`;
  document.querySelector('#bill-total').textContent = `Rs. ${total}`;

  if (visitFee === 699) {
    document.querySelector('#bill-note').textContent = 'Farm travel charge is extra, we tell you on the call. Medicines and lab tests are charged separately';
  } else {
    document.querySelector('#bill-note').textContent = 'Medicines, vaccines and lab tests are charged separately';
  }
}

if (estimator !== null) {
  estimator.addEventListener('input', calculateCost);
  calculateCost();
}

// ---------- services page: vaccine timing helper ----------
const vacBtn = document.querySelector('#vac-btn');
const vacResult = document.querySelector('#vac-result');
const ageConvert = document.querySelector('#age-convert');

// works out the age in weeks from years and months
function getWeeks() {
  const years = parseInt(document.querySelector('#vac-years').value);
  const months = parseInt(document.querySelector('#vac-months').value);
  const y = isNaN(years) ? 0 : years;
  const m = isNaN(months) ? 0 : months;
  return Math.round(y * 52 + m * 4.35);
}

function showConvertedAge() {
  ageConvert.textContent = `Your pet's age is about ${getWeeks()} weeks.`;
}

function showVaccineTiming() {
  const weeks = getWeeks();
  const pet = document.querySelector('input[name="vac-pet"]:checked').value;
  const last = document.querySelector('#vac-last').value;
  let text = '';

  if (weeks < 1) {
    vacResult.textContent = 'Please tell us your pet\'s age first.';
    return;
  }

  if (weeks >= 20) {
    // an adult pet: the answer depends on the last vaccine
    if (last === 'recent') {
      text = 'Your pet was vaccinated recently, so it is most likely protected. The next yearly booster is usually due about a year after the last one.';
    } else if (last === 'mid') {
      text = 'The yearly booster will be due in the next few months. It is a good time to book a visit.';
    } else if (last === 'old') {
      text = 'More than a year has passed, so a booster is probably due now. Please book a visit soon.';
    } else {
      text = 'If you are not sure about the last vaccine, it is safest to speak to the doctor. He can plan the vaccines from today.';
    }
  } else if (pet === 'dog') {
    if (weeks < 6) {
      text = 'Your puppy is still very young for the first vaccine. Call us for advice on feeding and deworming.';
    } else if (weeks < 10) {
      text = 'The first combined vaccine is usually given around 6 to 8 weeks. It may be due now.';
    } else if (weeks < 14) {
      text = 'The second combined vaccine is usually given around 10 to 12 weeks. The anti-rabies vaccine is usually given from about 12 weeks.';
    } else {
      text = 'The third combined vaccine is usually given around 14 to 16 weeks. Check that anti-rabies is done too.';
    }
  } else {
    if (weeks < 8) {
      text = 'Your kitten is still very young for the first vaccine. Call us for advice on feeding and deworming.';
    } else if (weeks < 12) {
      text = 'The first kitten vaccine is usually given around 8 weeks. It may be due now.';
    } else if (weeks < 16) {
      text = 'The second kitten vaccine is usually given around 12 weeks. The anti-rabies vaccine is usually given from about 12 weeks.';
    } else {
      text = 'The third kitten vaccine is usually given around 16 weeks. Check that anti-rabies is done too.';
    }
  }

  document.activeElement.blur();
  vacResult.textContent = text + ' Dr. Venu will confirm the exact plan for your pet. Book a home vaccination on the Book a Visit page.';
}

if (vacBtn !== null) {
  vacBtn.addEventListener('click', showVaccineTiming);
  // pressing Enter shows the result and removes the blinking line from the box
  const vacBoxes = [document.querySelector('#vac-years'), document.querySelector('#vac-months')];
  for (let i = 0; i < vacBoxes.length; i++) {
    vacBoxes[i].addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        showVaccineTiming();
        e.target.blur();
      }
    });
  }
  document.querySelector('#vac-years').addEventListener('input', showConvertedAge);
  document.querySelector('#vac-months').addEventListener('input', showConvertedAge);
  showConvertedAge();
}

// ---------- care hub: should I call now? ----------
const helper = document.querySelector('#helper');
const helperResult = document.querySelector('#helper-result');

function checkHelper() {
  const reds = document.querySelectorAll('.flag-red:checked').length;
  const yellows = document.querySelectorAll('.flag-yellow:checked').length;

  helperResult.classList.remove('result-red', 'result-yellow', 'result-green');

  if (reds > 0) {
    helperResult.textContent = 'Call us NOW on 70952 83877. If your animal is not breathing well, is bleeding heavily or has had a poison, start moving towards the nearest 24-hour animal hospital while you call.';
    helperResult.classList.add('result-red');
  } else if (yellows >= 2) {
    helperResult.textContent = 'Please book a visit today. More than one worrying sign together is best checked early. Call or WhatsApp us.';
    helperResult.classList.add('result-yellow');
  } else if (yellows === 1) {
    helperResult.textContent = 'Keep a close watch and offer water. If it continues for a day, or gets worse, please book a visit.';
    helperResult.classList.add('result-yellow');
  } else {
    helperResult.textContent = 'Nothing ticked. If something still worries you, trust your instinct and call us. We are open 24 hours.';
    helperResult.classList.add('result-green');
  }
}

if (helper !== null) {
  helper.addEventListener('change', checkHelper);
}

// ---------- care hub: heat safety meter ----------
const heatRange = document.querySelector('#heat-range');
const heatValue = document.querySelector('#heat-value');
const heatResult = document.querySelector('#heat-result');

function checkHeat() {
  const temp = parseInt(heatRange.value);
  heatValue.textContent = temp;
  heatResult.classList.remove('result-red', 'result-yellow', 'result-green');

  if (temp <= 10) {
    heatResult.textContent = 'Cold. Short walks are fine. Young, old and thin-coated pets may need a warm blanket or a cosy corner indoors.';
    heatResult.classList.add('result-green');
  } else if (temp <= 30) {
    heatResult.textContent = 'Comfortable. Normal walks are fine. Still carry water.';
    heatResult.classList.add('result-green');
  } else if (temp <= 35) {
    heatResult.textContent = 'Warm. Walk early in the morning or late in the evening, and keep fresh water out.';
    heatResult.classList.add('result-yellow');
  } else if (temp <= 40) {
    heatResult.textContent = 'Hot. Only short walks on grass or shade. Hot roads can burn paws. Never leave an animal in a parked car.';
    heatResult.classList.add('result-yellow');
  } else {
    heatResult.textContent = 'Danger. Keep animals indoors on a cool floor with water. Heavy panting, drooling or collapse needs a doctor straight away. Call 70952 83877.';
    heatResult.classList.add('result-red');
  }
}

if (heatRange !== null) {
  heatRange.addEventListener('input', checkHeat);
  checkHeat();
}

// ---------- care hub: care tips ----------
const tips = [
  'Keep fresh, cool water in two separate corners of your home during Hyderabad summers, so older pets do not have to walk far when thirsty.',
  'In summer, walk dogs early in the morning or late in the evening. A hot road can burn their paws.',
  'Keep your pet\'s vaccine papers in one folder, or take a photo of them on your phone.',
  'Brush your pet often. It is a good time to look for ticks, lumps and skin problems.',
  'Weigh your pet once a month. A sudden change in weight is worth a call.',
  'Never give human medicines such as paracetamol to animals. Some can be very dangerous.',
  'A cat that has not eaten for a whole day needs a check-up. Please call us.',
  'For cows and other farm animals, clean the shed floor and the water trough every day.'
];
let tipCounter = 0;
const tipBtn = document.querySelector('#tip-btn');
const tipText = document.querySelector('#daily-tip-text');

if (tipBtn !== null) {
  tipBtn.addEventListener('click', function () {
    tipCounter = (tipCounter + 1) % tips.length;
    tipText.textContent = tips[tipCounter];
  });
}

// ---------- care hub: home visit checklist ----------
const prepChecks = document.querySelectorAll('.prep-check');
const prepStatus = document.querySelector('#prep-status');
const prepBar = document.querySelector('#prep-bar');

function updatePrep() {
  let done = 0;
  for (let i = 0; i < prepChecks.length; i++) {
    if (prepChecks[i].checked) {
      done++;
    }
  }
  prepBar.style.width = (done / prepChecks.length) * 100 + '%';

  if (done === prepChecks.length) {
    prepStatus.textContent = 'All set! Dr. Venu can come any time.';
  } else {
    prepStatus.textContent = `${done} of ${prepChecks.length} steps ready.`;
  }
}
if (prepBar !== null) {
  updatePrep();
}

for (let i = 0; i < prepChecks.length; i++) {
  prepChecks[i].addEventListener('change', updatePrep);
}

// ---------- care hub: pet age in human years ----------
const ageBtn = document.querySelector('#age-btn');
const ageResult = document.querySelector('#age-result');

function findHumanAge() {
  const years = parseInt(document.querySelector('#pet-age').value);
  const pet = document.querySelector('input[name="age-pet"]:checked').value;

  if (isNaN(years) || years < 1) {
    ageResult.textContent = 'Please type an age of 1 year or more.';
    return;
  }

  let humanAge = 15;
  if (years === 2) {
    humanAge = 24;
  } else if (years > 2) {
    if (pet === 'dog') {
      humanAge = 24 + (years - 2) * 5;
    } else {
      humanAge = 24 + (years - 2) * 4;
    }
  }

  let text = `Your ${pet} is ${years} years old, which is about ${humanAge} in human years.`;
  if (years >= 7) {
    text += ' Older pets are happiest with a check-up every six months.';
  }
  ageResult.textContent = text;
}

if (ageBtn !== null) {
  ageBtn.addEventListener('click', findHumanAge);
}

// ---------- care hub: name picker ----------
const names = ['Coco', 'Mochi', 'Bruno', 'Simba', 'Pepper', 'Biscuit', 'Luna', 'Ginger', 'Peanut', 'Oreo', 'Milo', 'Chiku', 'Moti', 'Golu', 'Zara', 'Tommy', 'Bholu', 'Raja', 'Rani', 'Sheru', 'Bunty', 'Mango', 'Chai', 'Masala', 'Jalebi', 'Laddoo', 'Kaju', 'Pappu', 'Cookie', 'Tiger', 'Chutki', 'Gulab', 'Jaggu', 'Pickle', 'Idli', 'Dosa'];
const nameBtn = document.querySelector('#name-btn');
const nameResult = document.querySelector('#name-result');

if (nameBtn !== null) {
  nameBtn.addEventListener('click', function () {
    const index = Math.floor(Math.random() * names.length);
    nameResult.textContent = names[index];
  });
}

// ---------- care hub: faq (one listener on the whole list) ----------
const faqList = document.querySelector('.faq-list');

if (faqList !== null) {
  faqList.addEventListener('click', function (e) {
    if (e.target.classList.contains('faq-question')) {
      e.target.nextElementSibling.classList.toggle('show');
    }
  });
}

// ---------- about page: certificate pop-up ----------
const certThumb = document.querySelector('#cert-thumb');
const certModal = document.querySelector('#cert-modal');
const certClose = document.querySelector('#cert-close');

if (certThumb !== null) {
  certThumb.addEventListener('click', function () {
    certModal.classList.add('show');
  });
  certClose.addEventListener('click', function () {
    certModal.classList.remove('show');
  });
  certModal.addEventListener('click', function (e) {
    if (e.target === certModal) {
      certModal.classList.remove('show');
    }
  });
}

// ---------- contact page: form check, then WhatsApp message ----------
const contactForm = document.querySelector('#contact-form');
const sendLink = document.querySelector('#send-link');
const formFeedback = document.querySelector('#form-feedback');

function checkForm() {
  const name = document.querySelector('#owner-name').value.trim();
  const phone = document.querySelector('#owner-phone').value.trim();
  const area = document.querySelector('#owner-area').value.trim();
  const notes = document.querySelector('#visit-notes').value.trim();
  const pet = document.querySelector('input[name="petType"]:checked').value;
  const need = document.querySelector('input[name="need"]:checked').value;

  // the green button only works when everything is filled in properly
  sendLink.setAttribute('href', '#contact-form');

  if (name === '') {
    formFeedback.textContent = 'Please type your name.';
    return;
  }
  if (phone.length !== 10 || isNaN(phone)) {
    formFeedback.textContent = 'Please type a mobile number of exactly 10 digits.';
    return;
  }
  if (area === '') {
    formFeedback.textContent = 'Please type your area.';
    return;
  }

  let message = `Hello, I am ${name}. I would like to book a home visit for my ${pet}, for ${need}. My area is ${area}. My number is ${phone}.`;
  if (notes !== '') {
    message += ` Note: ${notes}.`;
  }

  sendLink.setAttribute('href', `https://wa.me/918008215050?text=${encodeURIComponent(message)}`);
  formFeedback.textContent = 'All good! Tap the green button to send your details on WhatsApp.';
}

if (contactForm !== null) {
  contactForm.addEventListener('input', checkForm);
  formFeedback.textContent = 'Fill in your name, mobile number and area to continue.';
}

// ---------- home page: doorways in the hero ----------
const doorRow = document.querySelector('#door-row');
const doorAnswer = document.querySelector('#door-answer');
const doorTexts = {
  dogs: 'Dogs: check-ups, vaccines, deworming, skin and ear care, all at home. First visit Rs. 399.',
  cats: 'Cats: no stressful carrier trip. Dr. Venu examines your cat in its own favourite corner. First visit Rs. 399.',
  farm: 'Cows, buffaloes, goats and other farm animals: Dr. Venu comes to your shed. Visits from Rs. 699. If your farm is far from the city, we add a small travel charge and tell you before we come.',
  exotic: 'Birds and exotic pets: tell us what you have when you call, and we will plan the visit with you. First visit Rs. 399.'
};

if (doorRow !== null) {
  doorRow.addEventListener('click', function (e) {
    const door = e.target.closest('.door');
    if (door === null) {
      return;
    }
    const allDoors = document.querySelectorAll('.door');
    for (let i = 0; i < allDoors.length; i++) {
      allDoors[i].classList.remove('active');
    }
    door.classList.add('active');
    doorAnswer.textContent = doorTexts[door.getAttribute('data-door')];
  });
}

// ---------- scroll up and scroll down buttons ----------
// each click moves about one screen, so you can go step by step
const scrollUp = document.querySelector('#scroll-up');
const scrollDown = document.querySelector('#scroll-down');

scrollUp.addEventListener('click', function () {
  window.scrollBy({ top: -window.innerHeight * 0.8, behavior: 'smooth' });
});
scrollDown.addEventListener('click', function () {
  window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
});

// ---------- care hub: adopting tabs ----------
const adoptTabs = document.querySelector('#adopt-tabs');

if (adoptTabs !== null) {
  adoptTabs.addEventListener('click', function (e) {
    if (!e.target.classList.contains('adopt-btn')) {
      return;
    }
    const buttons = document.querySelectorAll('.adopt-btn');
    const panels = document.querySelectorAll('.adopt-panel');
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove('active-filter');
    }
    for (let j = 0; j < panels.length; j++) {
      panels[j].classList.add('hidden');
    }
    e.target.classList.add('active-filter');
    document.querySelector('#adopt-' + e.target.getAttribute('data-adopt')).classList.remove('hidden');
  });
}

// ---------- care hub: fun facts, a new one every 8 seconds ----------
const facts = [
  'Dogs are descended from wolves. People and dogs have lived together for well over 15,000 years.',
  'Indian pariah dogs were not bred for a look. They are a natural type that has lived alongside people in India for a very long time.',
  'Pet cats are descended from the African wildcat. They moved close to people about 10,000 years ago, when grain stores brought mice.',
  'Chickens are descended from the red junglefowl, a wild bird of South and Southeast Asia.',
  'Horses were first tamed about 5,000 years ago on the grasslands of Eurasia.',
  'Birds are living relatives of the dinosaurs. Every parrot is a tiny cousin of the dinosaur family.',
  'Whales are cousins of land animals. Early whale relatives, such as Pakicetus, walked on land about 50 million years ago, and their fossils were found in Pakistan.',
  'The emperor Ashoka wrote on rock edicts, over 2,000 years ago, about medical care for animals as well as people.',
  'Ancient Indian writings on caring for horses are linked to a teacher called Shalihotra, so animal doctors have a very old history here.',
  'Cattle were kept by people in South Asia more than 7,000 years ago, and the humped zebu cow is still common in India today.'
];
let factCounter = 0;
const factBox = document.querySelector('#fact-box');

function showNextFact() {
  factBox.classList.add('fading');
  setTimeout(function () {
    factBox.textContent = facts[factCounter];
    factBox.classList.remove('fading');
    factCounter = (factCounter + 1) % facts.length;
  }, 500);
}

if (factBox !== null) {
  factBox.textContent = facts[0];
  factCounter = 1;
  setInterval(showNextFact, 8000);
}

// ---------- vaccination drives page: form check, then WhatsApp ----------
const driveForm = document.querySelector('#drive-form');
const driveSend = document.querySelector('#drive-send');
const driveFeedback = document.querySelector('#drive-feedback');

function checkDriveForm() {
  const name = document.querySelector('#drive-name').value.trim();
  const phone = document.querySelector('#drive-phone').value.trim();
  const area = document.querySelector('#drive-area').value.trim();
  const count = parseInt(document.querySelector('#drive-count').value);
  const group = document.querySelector('input[name="groupType"]:checked').value;

  driveSend.setAttribute('href', '#drive-form');

  if (name === '') {
    driveFeedback.textContent = 'Please type your name or your group\'s name.';
    return;
  }
  if (phone.length !== 10 || isNaN(phone)) {
    driveFeedback.textContent = 'Please type a mobile number of exactly 10 digits.';
    return;
  }
  if (area === '') {
    driveFeedback.textContent = 'Please type the place or area.';
    return;
  }
  if (isNaN(count) || count < 1) {
    driveFeedback.textContent = 'Please type about how many animals.';
    return;
  }

  const message = `Hello, I am ${name}, from ${area}. We are ${group} and would like to ask about a vaccination drive for about ${count} animals. My number is ${phone}.`;
  driveSend.setAttribute('href', `https://wa.me/918008215050?text=${encodeURIComponent(message)}`);
  driveFeedback.textContent = 'All good! Tap the green button to send your details on WhatsApp.';
}

if (driveForm !== null) {
  driveForm.addEventListener('input', checkDriveForm);
  driveFeedback.textContent = 'Fill in all the boxes to continue.';
}
