/* =========================================================
   Queen GV – site script
   ---------------------------------------------------------
   EDIT YOUR DETAILS HERE (everything on the page updates)
   ========================================================= */
const CONFIG = {
  phone: "+91XXXXXXXXXX",            // click-to-call number, e.g. "+919876543210"
  whatsapp: "91XXXXXXXXXX",          // WhatsApp number, digits only with country code, e.g. "919876543210"
  whatsappMessage: "Hi Queen GV, I want to join as a delivery partner",
  instagram: "yourinstagramhandle",  // without the @
  email: "your@email.com",
  address: "[Office address], Madurai, Tamil Nadu",
  hours: "Mon–Sun, 9 AM – 7 PM",

  /* Where registrations go. Pick ONE (leave the others empty):
     1. Formspree – create a free form at https://formspree.io, paste its URL here,
        e.g. "https://formspree.io/f/abcdwxyz". Submissions arrive in your email.
     2. Google Sheets – paste your Apps Script Web App URL (see README.md + backend/Code.gs),
        e.g. "https://script.google.com/macros/s/AKfy.../exec". Each registration becomes a new row.
     If both are empty, the form opens WhatsApp with the rider's details filled in. */
  formspreeEndpoint: "",
  googleSheetsUrl: ""
};

/* Areas shown on the map, chips and form dropdown.
   x / y = position on the illustrated map (0–600 wide, 0–420 tall).
   side: where the label sits ("l" = left, "r" = right, "b" = below). Add or remove freely. */
const AREAS = [
  { name: "Anna Nagar",        ta: "அண்ணா நகர்",        x: 447, y: 142, side: "r" },
  { name: "K.K. Nagar",        ta: "கே.கே. நகர்",        x: 447, y: 93,  side: "r" },
  { name: "Tallakulam",        ta: "தல்லாகுளம்",        x: 398, y: 80,  side: "l" },
  { name: "Goripalayam",       ta: "கோரிப்பாளையம்",     x: 349, y: 104, side: "l" },
  { name: "Periyar",           ta: "பெரியார்",           x: 282, y: 186, side: "l" },
  { name: "Mattuthavani",      ta: "மாட்டுத்தாவணி",     x: 506, y: 52,  side: "l" },
  { name: "Thiruparankundram", ta: "திருப்பரங்குன்றம்", x: 84,  y: 349, side: "b" },
  { name: "Avaniyapuram",      ta: "அவனியாபுரம்",       x: 241, y: 362, side: "r" },
  { name: "Simmakkal",         ta: "சிம்மக்கல்",         x: 318, y: 134, side: "l" },
  { name: "Villapuram",        ta: "வில்லாபுரம்",        x: 302, y: 276, side: "r" }
];

/* ---------------- Tamil translations ---------------- */
const TA = {
  strip_free:"100% இலவச பதிவு – சேர்க்கை கட்டணம் இல்லை",
  nav_home:"முகப்பு", nav_about:"எங்களைப் பற்றி", nav_services:"சேவைகள்", nav_fleet:"எங்கள் பைக்குகள்",
  nav_join:"சேருங்கள்", nav_contact:"தொடர்பு", register_now:"இப்போதே பதிவு செய்க", call_us:"அழைக்கவும்", call:"அழைக்க",
  hiring:"மதுரையில் இப்போது ஆட்கள் தேவை",
  tagline:"Queen GV உடன் பயணியுங்கள் – மதுரை முழுவதும் டெலிவரி",
  hero_title_a:"மதுரையில்", hero_title_b:"டெலிவரி பார்ட்னராக", hero_title_c:"தினமும் சம்பாதியுங்கள்",
  hero_sub:"Queen GV டெலிவரி ரைடர்களை பணியமர்த்துகிறது. பைக் உள்ளது – சொந்த பைக் இல்லையா? பிரச்சனை இல்லை!",
  fb1_t:"வாராந்திர சம்பளம்", fb1_s:"ஒவ்வொரு வாரமும்", fb2_t:"5 பைக்குகள் தயார்", fb2_s:"சொந்த பைக் தேவையில்லை",
  stat_bikes:"நிறுவன பைக்குகள்", stat_areas:"பகுதிகள்", stat_fee:"சேர்க்கை கட்டணம்", stat_call:"திரும்ப அழைப்பு",
  av1:"தேர்வு", av2:"பயிற்சி", av3:"ஆதரவு",
  about_eyebrow:"எங்களைப் பற்றி", about_title:"மதுரையின் சொந்த டெலிவரி குழு",
  about_p1:"Queen GV என்பது மதுரையைச் சேர்ந்த டெலிவரி ஃப்ளீட் நிறுவனம். Zomato தளத்தில் உணவு டெலிவரி செய்ய ரைடர்களை நாங்கள் தேர்வு செய்து, பயிற்சி அளித்து, ஆதரவு தருகிறோம்.",
  about_p2:"எங்களிடம் 5 சொந்த பைக்குகள் உள்ளன. சொந்த பைக் இல்லாதவர்களும் உடனே சம்பாதிக்கத் தொடங்கலாம்.",
  ab_t1:"நேரில் சந்திக்கக்கூடிய மதுரை உள்ளூர் குழு", ab_t2:"ஆப் பதிவு மற்றும் ஆவணங்களில் உதவி", ab_t3:"பைக்குகளை நாங்களே சர்வீஸ் செய்கிறோம்",
  services_eyebrow:"எங்கள் சேவைகள்", services_title:"மதுரை முழுவதும் டெலிவரி சேவை",
  services_sub:"எங்கள் ரைடர்கள் நகரம் முழுவதும் உணவு ஆர்டர்களை டெலிவரி செய்கிறார்கள். Google Maps-ல் பார்க்க ஒரு பகுதியைத் தொடுங்கள்.",
  tab_area:"பகுதி வரைபடம்", tab_live:"நேரடி Google Map", areas_title:"நாங்கள் சேவை செய்யும் பகுதிகள்",
  map_note:"வரைபடம் தோராயமானது. Google Maps-ல் திறக்க பின் அல்லது பகுதி பெயரைத் தொடுங்கள்.",
  live_fallback:"நேரடி வரைபடம் இங்கே தெரியவில்லை என்றால், Google Maps-ல் நேரடியாகத் திறக்கவும்.",
  open_gmaps:"Google Maps-ல் திறக்க", and_more:"+ மதுரை முழுவதும் மேலும் பல பகுதிகள்",
  fleet_eyebrow:"எங்கள் பைக்குகள்", fleet_title:"நிறுவனத்தின் 5 சொந்த பைக்குகள்",
  fleet_1:"சொந்த பைக் இல்லாத ரைடர்களுக்கு கிடைக்கும்", fleet_2:"Queen GV மூலம் தொடர் சர்வீஸ் மற்றும் பராமரிப்பு",
  fleet_3:"வாகனம் வாங்காமலே சம்பாதிக்கத் தொடங்குங்கள்", fleet_cta:"நிறுவன பைக் கேளுங்கள்", serviced:"சர்வீஸ்",
  why_eyebrow:"ஏன் Queen GV?", why_title:"எங்கள் ரைடர்களுக்கான நன்மைகள்",
  w1_t:"பைக் வழங்கப்படும்", w1_p:"சொந்த வாகனம் தேவையில்லை – எங்கள் பைக்கைப் பயன்படுத்துங்கள்.",
  w2_t:"நெகிழ்வான ஷிஃப்ட்", w2_p:"முழு நேரம் அல்லது பகுதி நேரம் – உங்கள் விருப்பம்.",
  w3_t:"வாராந்திர சம்பளம்", w3_p:"ஒவ்வொரு வாரமும் உங்கள் வருமானம் வழங்கப்படும்.",
  w4_t:"உங்கள் பகுதியிலேயே வேலை", w4_p:"உங்கள் வீட்டுக்கு அருகிலுள்ள மதுரை பகுதியில் டெலிவரி செய்யுங்கள்.",
  w5_t:"பயிற்சி & ஆதரவு", w5_p:"ஆப் பயிற்சி மற்றும் களத்தில் எங்கள் குழுவின் ஆதரவு.",
  w6_t:"எரிபொருள் / ஊக்கத்தொகை", w6_p:"எரிபொருள் மற்றும் செயல்திறன் ஊக்கத்தொகை ஆதரவு.",
  el_eyebrow:"தகுதி & ஆவணங்கள்", el_title:"சேர உங்களுக்குத் தேவையானவை",
  d1:"வயது 18+", d2:"செல்லுபடியான இருசக்கர ஓட்டுநர் உரிமம்", d3:"ஆதார் அட்டை", d4:"பான் அட்டை", d5:"வங்கிக் கணக்கு", d6:"ஆண்ட்ராய்டு ஸ்மார்ட்போன்",
  how_eyebrow:"எப்படி வேலை செய்கிறது", how_title:"3 எளிய படிகளில் தொடங்குங்கள்",
  s1_t:"ஆன்லைனில் பதிவு செய்யுங்கள்", s1_p:"கீழே உள்ள சிறிய படிவத்தை நிரப்புங்கள் – 2 நிமிடம் போதும்.",
  s2_t:"நாங்கள் அழைத்து சரிபார்ப்போம்", s2_p:"எங்கள் குழு உங்களை அழைத்து ஆவணங்களைச் சரிபார்க்கும்.",
  s3_t:"பைக் பெற்று தொடங்குங்கள்", s3_p:"தேவைப்பட்டால் பைக்கைப் பெற்று டெலிவரி செய்யத் தொடங்குங்கள்.",
  join_eyebrow:"சேருங்கள்", join_title:"டெலிவரி பார்ட்னராக பதிவு செய்யுங்கள்",
  join_sub:"உங்கள் விவரங்களை நிரப்புங்கள். எங்கள் குழு 24 மணி நேரத்தில் அழைக்கும்.",
  wa_cta:"வாட்ஸ்அப் வசதியா? எங்களுக்கு மெசேஜ் செய்யுங்கள்",
  f_name:"முழு பெயர் *", f_mobile:"மொபைல் எண் *", f_whatsapp:"வாட்ஸ்அப் எண் *", f_same:"மொபைல் எண்ணே",
  f_age:"வயது *", f_area:"மதுரையில் உங்கள் பகுதி *", f_select:"-- தேர்வு செய்க --", f_other:"மற்றவை",
  f_bike:"உங்களிடம் சொந்த பைக் உள்ளதா? *", yes:"ஆம்", no:"இல்லை", f_needbike:"இல்லை – நிறுவன பைக் வேண்டும்",
  f_licence:"ஓட்டுநர் உரிமம் உள்ளதா? *", f_shift:"விருப்பமான ஷிஃப்ட் *",
  sh_m:"காலை", sh_e:"மாலை", sh_n:"இரவு", sh_f:"முழு நாள்",
  f_exp:"டெலிவரி அனுபவம் *", ex_f:"புதியவர்", ex_e:"அனுபவம் உள்ளவர்",
  f_msg:"செய்தி (விருப்பம்)", f_consent:"Queen GV என்னை போன்/வாட்ஸ்அப் மூலம் தொடர்பு கொள்ள ஒப்புக்கொள்கிறேன்.",
  free_note:"பதிவு முற்றிலும் இலவசம். சேர Queen GV ஒருபோதும் பணம் கேட்பதில்லை.",
  success:"நன்றி! எங்கள் குழு 24 மணி நேரத்தில் உங்களை அழைக்கும்.",
  faq_title:"அடிக்கடி கேட்கப்படும் கேள்விகள்",
  q1:"எனக்கு சொந்த பைக் தேவையா?", a1:"இல்லை. சொந்த பைக் இல்லாத ரைடர்களுக்காக Queen GV-யிடம் 5 பைக்குகள் உள்ளன. உங்களிடம் பைக் இருந்தால் அதையும் பயன்படுத்தலாம்.",
  q2:"எவ்வளவு சம்பாதிக்கலாம்?", a2:"வருமானம் ஆர்டர்களின் எண்ணிக்கை, வேலை நேரம் மற்றும் ஊக்கத்தொகையைப் பொறுத்தது. நாங்கள் அழைக்கும்போது தற்போதைய விவரங்களை விளக்குவோம்.",
  q3:"வேலை நேரம் என்ன?", a3:"காலை, மாலை, இரவு அல்லது முழு நாள் ஷிஃப்ட் – முழு நேரம் அல்லது பகுதி நேரம் தேர்வு செய்யலாம்.",
  q4:"சேர்க்கை கட்டணம் உண்டா?", a4:"இல்லை. பதிவு முற்றிலும் இலவசம். சேர Queen GV ஒருபோதும் பணம் கேட்பதில்லை.",
  q5:"எவ்வளவு விரைவில் தொடங்கலாம்?", a5:"24 மணி நேரத்தில் அழைப்போம். ஆவணங்கள் சரிபார்க்கப்பட்டதும், சில நாட்களில் டெலிவரி செய்யத் தொடங்கலாம்.",
  contact_eyebrow:"தொடர்பு", contact_title:"எங்கள் குழுவுடன் பேசுங்கள்",
  c_phone:"தொலைபேசி", c_email:"மின்னஞ்சல்", c_office:"அலுவலகம்", c_hours:"வேலை நேரம்", quick_links:"விரைவு இணைப்புகள்",
  cta_title:"மதுரையில் சம்பாதிக்கத் தயாரா?"
};

const ERR = {
  en:{ required:"This field is required", mobile:"Enter a valid 10-digit mobile number", age:"Age must be 18 or above", consent:"Please tick to agree", fail:"Could not submit. Please try again or WhatsApp us.", sending:"Sending..." },
  ta:{ required:"இந்த விவரம் தேவை", mobile:"சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்", age:"வயது 18 அல்லது அதற்கு மேல் இருக்க வேண்டும்", consent:"ஒப்புதலைத் தேர்வு செய்யவும்", fail:"சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்.", sending:"அனுப்புகிறது..." }
};

(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const gmaps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  let lang = "en";

  /* ---------- Contact details from CONFIG ---------- */
  const waLink = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  $$(".js-call").forEach(a => a.href = `tel:${CONFIG.phone}`);
  $$(".js-wa").forEach(a => a.href = waLink);
  $$(".js-ig").forEach(a => a.href = `https://instagram.com/${CONFIG.instagram}`);
  $$(".js-mail").forEach(a => a.href = `mailto:${CONFIG.email}`);
  $$(".js-office").forEach(a => a.href = gmaps(CONFIG.address));
  $$(".js-phone-text").forEach(e => e.textContent = CONFIG.phone.replace(/^\+91/, "+91 "));
  $$(".js-wa-text").forEach(e => e.textContent = "+" + CONFIG.whatsapp.replace(/^91/, "91 "));
  $$(".js-ig-text").forEach(e => e.textContent = "@" + CONFIG.instagram);
  $$(".js-mail-text").forEach(e => e.textContent = CONFIG.email);
  $$(".js-address").forEach(e => e.textContent = CONFIG.address);
  $$(".js-hours").forEach(e => e.textContent = CONFIG.hours);

  /* ---------- Areas: map pins, chips, dropdown ---------- */
  const mapBox = $("#areaMap"), chipList = $("#areaChips"), areaSel = $("#area");
  const pinIcon = '<svg class="ico"><use href="#i-pin"/></svg>';
  AREAS.forEach((a, i) => {
    const pin = document.createElement("a");
    pin.className = "pin" + (a.side === "l" ? " left" : a.side === "b" ? " below" : "");
    pin.href = gmaps(a.name + ", Madurai, Tamil Nadu");
    pin.target = "_blank"; pin.rel = "noopener";
    pin.style.left = (a.x / 6) + "%";
    pin.style.top = (a.y / 4.2) + "%";
    pin.dataset.i = i;
    pin.setAttribute("aria-label", a.name + " – open in Google Maps");
    pin.innerHTML = '<span class="head"></span><span class="lbl"></span>';
    mapBox.appendChild(pin);

    const li = document.createElement("li");
    const chip = document.createElement("a");
    chip.className = "chip";
    chip.href = pin.href; chip.target = "_blank"; chip.rel = "noopener";
    chip.dataset.i = i;
    chip.innerHTML = pinIcon + '<span class="nm"></span>';
    li.appendChild(chip); chipList.appendChild(li);

    const opt = document.createElement("option");
    opt.value = a.name; opt.className = "area-opt"; opt.dataset.i = i;
    areaSel.insertBefore(opt, areaSel.lastElementChild);
  });
  function renderAreaNames() {
    $$(".pin .lbl").forEach((l, i) => l.textContent = lang === "ta" ? AREAS[i].ta : AREAS[i].name);
    $$(".chip .nm").forEach((l, i) => l.textContent = lang === "ta" ? AREAS[i].ta : AREAS[i].name);
    $$(".area-opt").forEach(o => { const a = AREAS[o.dataset.i]; o.textContent = lang === "ta" ? `${a.ta} (${a.name})` : a.name; });
  }
  const highlight = (i, on) => $$(`[data-i="${i}"]`).forEach(el => el.classList.toggle("on", on));
  $$(".pin,.chip").forEach(el => {
    el.addEventListener("mouseenter", () => highlight(el.dataset.i, true));
    el.addEventListener("mouseleave", () => highlight(el.dataset.i, false));
    el.addEventListener("focus", () => highlight(el.dataset.i, true));
    el.addEventListener("blur", () => highlight(el.dataset.i, false));
  });

  /* ---------- Map tabs (live Google map loads only when asked) ---------- */
  let liveLoaded = false;
  $$(".map-tab").forEach(tab => tab.addEventListener("click", () => {
    const live = tab.dataset.view === "live";
    $$(".map-tab").forEach(t => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", t === tab); });
    $("#viewArea").classList.toggle("hidden", live);
    $("#viewLive").classList.toggle("hidden", !live);
    if (live && !liveLoaded) {
      liveLoaded = true;
      const f = document.createElement("iframe");
      f.title = "Google Map of Madurai"; f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://www.google.com/maps?q=Madurai,+Tamil+Nadu&z=12&output=embed";
      $("#liveMap").appendChild(f);
    }
  }));

  /* ---------- Header: shadow + active link ---------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if ("IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) $$("#navLinks a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["home", "about", "services", "fleet", "join", "contact"].forEach(id => { const s = document.getElementById(id); if (s) navObs.observe(s); });
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Language toggle ---------- */
  const EN = {};
  $$("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in EN)) EN[el.dataset.i18n] = el.textContent; });
  function applyLang(l) {
    lang = l;
    const dict = l === "ta" ? TA : EN;
    $$("[data-i18n]").forEach(el => { const t = dict[el.dataset.i18n]; if (t) el.textContent = t; });
    document.documentElement.lang = l;
    document.body.classList.toggle("ta", l === "ta");
    $("#langToggle").textContent = l === "ta" ? "English" : "தமிழ்";
    renderAreaNames();
    try { localStorage.setItem("qgv-lang", l); } catch (e) {}
  }
  $("#langToggle").addEventListener("click", () => applyLang(lang === "en" ? "ta" : "en"));
  let saved = "en";
  try { saved = localStorage.getItem("qgv-lang") || "en"; } catch (e) {}
  applyLang(saved);

  /* ---------- Fade-in on scroll ---------- */
  if ("IntersectionObserver" in window) {
    const fadeObs = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("show"); fadeObs.unobserve(en.target); }
    }), { threshold: 0.12 });
    $$(".fade").forEach(el => fadeObs.observe(el));
  } else { $$(".fade").forEach(el => el.classList.add("show")); }

  /* ---------- Registration form ---------- */
  const form = $("#regForm");
  const mobile = $("#mobile"), wa = $("#whatsapp"), same = $("#sameAsMobile");
  const areaOther = $("#areaOther"), formError = $("#formError");

  [mobile, wa].forEach(i => i.addEventListener("input", () => {
    i.value = i.value.replace(/\D/g, "").slice(0, 10);
    if (same.checked && i === mobile) wa.value = mobile.value;
  }));
  same.addEventListener("change", () => {
    wa.readOnly = same.checked;
    if (same.checked) wa.value = mobile.value;
  });
  areaSel.addEventListener("change", () => {
    const other = areaSel.value === "Other";
    areaOther.classList.toggle("hidden", !other);
    areaOther.required = other;
    if (other) areaOther.focus();
  });

  const setErr = (field, msg) => {
    const wrap = field.closest(".field");
    wrap.classList.toggle("invalid", !!msg);
    const s = $(".err", wrap); if (s) s.textContent = msg || "";
  };

  function validate() {
    const E = ERR[lang]; let ok = true, first = null;
    const fail = (el, m) => { setErr(el, m); ok = false; first = first || el; };
    const name = $("#name");
    name.value.trim().length < 2 ? fail(name, E.required) : setErr(name);
    /^[6-9]\d{9}$/.test(mobile.value) ? setErr(mobile) : fail(mobile, E.mobile);
    /^[6-9]\d{9}$/.test(wa.value) ? setErr(wa) : fail(wa, E.mobile);
    const age = $("#age"), n = parseInt(age.value, 10);
    !age.value ? fail(age, E.required) : (n < 18 || n > 60) ? fail(age, E.age) : setErr(age);
    (!areaSel.value || (areaSel.value === "Other" && !areaOther.value.trim())) ? fail(areaSel, E.required) : setErr(areaSel);
    ["Own Bike", "Driving Licence"].forEach(nm => {
      const r = $(`input[name="${nm}"]`);
      $(`input[name="${nm}"]:checked`) ? setErr(r) : fail(r, E.required);
    });
    ["#shift", "#exp"].forEach(id => { const s = $(id); s.value ? setErr(s) : fail(s, E.required); });
    const c = $("#consent"); c.checked ? setErr(c) : fail(c, E.consent);
    if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: "smooth", block: "center" }); }
    return ok;
  }

  form.addEventListener("input", e => {
    const w = e.target.closest(".field.invalid");
    if (w) { w.classList.remove("invalid"); const s = $(".err", w); if (s) s.textContent = ""; }
  });

  function collect() {
    const fd = new FormData(form);
    if (fd.get("Area") === "Other") fd.set("Area", "Other: " + (fd.get("Other Area") || ""));
    fd.delete("Other Area");
    fd.append("Submitted", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));
    return fd;
  }

  function showSuccess() {
    form.classList.add("hidden");
    $("#successBox").classList.remove("hidden");
    $("#join").scrollIntoView({ behavior: "smooth" });
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    formError.classList.add("hidden");
    if ($("input[name=_gotcha]").value) return; // bot
    if (!validate()) return;
    const btn = $("#submitBtn"), label = btn.textContent;
    btn.disabled = true; btn.textContent = ERR[lang].sending;
    const fd = collect();

    try {
      if (CONFIG.formspreeEndpoint) {
        fd.append("_subject", "New rider registration – Queen GV");
        const res = await fetch(CONFIG.formspreeEndpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("Formspree " + res.status);
      } else if (CONFIG.googleSheetsUrl) {
        // Sent as a simple form post so Google Apps Script can read it (see backend/Code.gs)
        fd.delete("_gotcha");
        await fetch(CONFIG.googleSheetsUrl, { method: "POST", body: new URLSearchParams(fd), mode: "no-cors" });
      } else {
        // Fallback: send details to Queen GV on WhatsApp
        let text = "New rider registration – Queen GV\n";
        for (const [k, v] of fd.entries()) if (k !== "_gotcha" && v) text += `${k}: ${v}\n`;
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }
      showSuccess();
    } catch (err) {
      formError.textContent = ERR[lang].fail;
      formError.classList.remove("hidden");
    } finally {
      btn.disabled = false; btn.textContent = label;
    }
  });
})();
