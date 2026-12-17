/*
  English / Filipino switch.
  English lives in index.html itself. Elements marked data-i18n="key" (text)
  or data-i18n-attr="attr:key;attr:key" (attributes) take their Filipino from FIL.
  The choice is remembered on this device. Dynamic booking text is in booking.js.
*/
(() => {
  const FIL = {
    "doc.title": "Tala Cove · Labindalawang villa sa isang tahimik na cove, Isla Malinaw",
    "skip": "Lumaktaw sa booking",
    "nav.cove": "Ang cove",
    "nav.villas": "Mga villa",
    "nav.boat": "Ang bangka",
    "nav.price": "Presyo",
    "nav.faq": "Mga tanong",

    "hero.h1": "Sa dapithapon,<br>sa inyo<br>ang cove.",
    "hero.p": "Labindalawang villa sa iisang dalampasigan. Walang day-tripper. Alas-kuwatro umaalis ang huling day-boat.",

    "book.title": "Tingnan ang inyong petsa",
    "label.checkin": "Dating",
    "label.checkout": "Alis",
    "label.guests": "Bisita",
    "opt.guests2": "2 adulto",
    "opt.guests1": "1 adulto",
    "breakdown.summary": "Tingnan kung paano ito nabuo",
    "hold": "Ireserba ang mga gabing ito",
    "share": "Ibahagi ang mga petsang ito",

    "label.name": "Pangalan ninyo",
    "ph.name": "Ana at Miguel",
    "label.email": "Email para sa kumpirmasyon",
    "label.note": "May dapat ba kaming malaman? <span>(opsyonal)</span>",
    "ph.note": "Anibersaryo, espesyal na pagkain, late na bangka…",
    "extras.legend": "Idagdag sa inyong stay <span>(opsyonal)</span>",
    "extra.reef": "Pribadong bangka papunta sa outer reef",
    "extra.reef.sub": "kalahating araw, para sa dalawa",
    "extra.massage": "Masahe sa inyong deck",
    "extra.massage.sub": "60 minuto bawat isa, para sa dalawa",
    "extra.dinner": "Hapunan sa paglubog ng araw, sa inyong deck",
    "extra.dinner.sub": "isang gabi, para sa dalawa",
    "extras.note": "Kasama na ang service charge at VAT sa mga presyong ito.",
    "back": "Baguhin ang petsa",
    "send": "Ipadala ang request",
    "confirm.h2": "Naka-hold na ang inyong mga gabi.",
    "confirm.demo": "Design test ito: walang request na talagang naipadala.",

    "alt.hero": "Mula sa itaas: isang bangkang nakadaong sa makitid at turkesang daluyan ng tubig sa pagitan ng mga pampang na limestone na puno ng gubat.",
    "alt.cove": "Tanaw mula sa himpapawid: isang kurbadong puting dalampasigan sa pagitan ng makapal na gubat at mababaw na turkesang reef.",
    "alt.night": "Isang plunge pool sa gabi, may mababang ilaw, at langit na may natitira pang kulay ng paglubog ng araw.",
    "alt.dusk": "Mga puno ng niyog na anino lang laban sa kahel at lilang langit ng paglubog ng araw sa madilim na dalampasigan.",

    "cove.caption": "Isang dalampasigan, isang reef, isang daan papasok. Larawan para sa ilustrasyon.",
    "cove.h2": "Isang buong cove, para sa labindalawang villa.",
    "cove.p1": "Nasa kanlurang bahagi ng Isla Malinaw ang Tala Cove, kung saan bumababa ang gubat hanggang sa dalampasigang mga apat na raang metro ang haba. Walang kalsada. Iisang bangka ang sinasakyan ng lahat, at umaalis ang mga day-boat bago mag-alas-kuwatro.",
    "cove.p2": "Labindalawang villa ang itinayo namin, at doon na kami tumigil. Nakaharap sa kanluran ang bawat isa, sa dagat.",
    "fact.1": "villa, at wala nang balak magdagdag",
    "fact.2": "sakay ng bangka mula sa jetty sa mainland",
    "fact.3": "huling day-boat palabas; pagkatapos noon, mga bisita na lang",
    "fact.4t": "Bawat",
    "fact.4": "villa ay nakaharap sa kanluran, tanaw ang paglubog ng araw sa dagat",
    "plan.title": "Plano ng cove",
    "plan.desc": "Pakurba ang dalampasigan. Apat na Shore Villa sa buhangin sa gitna, limang Tide Villa sa hilagang kurba, at tatlong Cliff Villa sa timog na headland. Lahat ay nakaharap sa kanluran, sa dagat.",
    "plan.water": "dagat · kanluran · paglubog ng araw",
    "plan.caption": "Plano ng villa para sa ilustrasyon.",

    "villas.h2": "Tatlong paraan ng pananatili, lahat para sa dalawa.",
    "villas.p": "Kada gabi ang presyo para sa villa, kasama ang almusal para sa dalawa at ang bangka balikan. Pumili ng isa at dadalhin namin ito sa inyong booking.",
    "villa.shore": "Nasa buhangin, sa gitna ng dalampasigan. May deck na may lilim, outdoor shower, at mga dalawampung hakbang lang ang dagat.<span>48 m² · king bed · para sa 2</span>",
    "villa.tide": "Nakatayo sa mga poste sa hilagang kurba, sa ibabaw ng mababaw na tubig kapag high tide. May hagdan mula sa deck diretso sa dagat.<span>56 m² · king bed · para sa 2</span>",
    "villa.cliff": "Nasa itaas ng timog na headland, may plunge pool sa gilid at tanaw ang buong cove sa ibaba. Konting akyat, kapalit ang pinakamagandang tanaw ng paglubog ng araw.<span>72 m² · king bed · plunge pool · para sa 2</span>",
    "pernight": "kada gabi",
    "choose.shore": "Piliin ang Shore",
    "choose.tide": "Piliin ang Tide",
    "choose.cliff": "Piliin ang Cliff",
    "villas.caption": "Para sa ilustrasyon ang mga drawing at availability ng villa.",
    "night.caption": "Pool ng Cliff Villa, pagkagabi. Larawan para sa ilustrasyon.",
    "night.pull": "Walang lobby, walang pila sa buffet. Ihahatid ang hapunan sa inyong deck, o maglakad sa dalampasigan papunta sa kusina.",
    "night.p": "Ang gabi ang buong punto ng lugar. Niluluto ng kusina ang dumating sa bangka kaninang umaga: inihaw na isda, kinilaw, kanin sa dahon ng saging, mangga. Sabihin lang sa amin sa almusal kung saan ninyo gustong kumain, at doon kami maghahanda ng mesa.",

    "boat.h2": "Apatnapung minuto sakay ng bangka.",
    "boat.p": "Sasalubungin kayo ng aming bangka sa jetty sa mainland at itatawid kayo sa loob ng mga apatnapung minuto. Sa ilalim ng deck ang mga bag; isusuot ang life jacket. Kapag kalmado ang dagat, makikita ninyo ang reef bago pa ang dalampasigan.",
    "boat.caption": "Araw-araw na bangka, kasama sa bawat stay. Para sa ilustrasyon ang mga oras.",
    "th.leaves": "Alis",
    "th.from": "Mula sa",
    "th.arrives": "Dating",
    "td.jetty": "Jetty sa mainland",
    "td.cove": "Ang cove",
    "td.atcove1": "9:40 sa cove",
    "td.atcove2": "13:40 sa cove",
    "td.atjetty1": "11:40 sa jetty",
    "td.atjetty2": "16:10 sa jetty",

    "dusk.h2": "Nakaharap sa paglubog ng araw ang bawat villa.",
    "dusk.p": "Ito ang iisang bagay na pinagplanuhan namin sa buong lugar. Bandang alas-sais, tumatahimik ang cove, nagiging kulay-tanso ang tubig, at wala kayong kailangang puntahan.",
    "sunsets.label": "Tinatayang oras ng paglubog ng araw",
    "m.jan": "Enero",
    "m.apr": "Abril",
    "m.jul": "Hulyo",
    "m.oct": "Oktubre",
    "sunsets.caption": "Tinatayang oras ng paglubog ng araw sa kanlurang baybayin.",

    "price.h2": "Ang presyong nakikita ninyo, iyon na ang presyo.",
    "price.p": "Kasama na sa total sa tabi ng “Ireserba ang mga gabing ito” ang 10% service charge at 12% VAT. Walang idadagdag sa checkout.",
    "price.inc": "Kasama",
    "price.exc": "Hindi kasama",
    "inc.1": "Ang bangka balikan, ayon sa araw-araw na iskedyul",
    "inc.2": "Almusal para sa dalawa, tuwing umaga",
    "inc.3": "Kayak, paddleboard at gamit sa snorkeling",
    "inc.4": "Service charge at VAT",
    "exc.1": "Tanghalian, hapunan at inumin",
    "exc.2": "Pribadong biyahe sa outer reef",
    "exc.3": "Masahe sa deck",
    "exc.4": "Environmental fee na binabayaran sa jetty",
    "exc.note": "Puwede ninyong idagdag ang biyahe sa reef, masahe sa deck o hapunan sa paglubog ng araw kapag ipinadala ninyo ang request, kasama ang presyo.",

    "faq.h2": "Bago kayo magtanong.",
    "faq.caption": "Para sa ilustrasyon ang mga patakaran at oras ng biyahe.",
    "faq.q1": "Paano makarating sa jetty?",
    "faq.a1": "Lumipad papunta sa airport sa mainland, tapos mga siyamnapung minuto sa kalsada papunta sa jetty. Puwede kaming mag-book ng van na sasalubong sa flight ninyo: isulat lang ang oras ng flight sa request. Habulin ang bangka ng 9:00 o 13:00.",
    "faq.q2": "Paano kung sumama ang panahon?",
    "faq.a2": "Tag-araw mula Disyembre hanggang Mayo. Mula Hunyo hanggang Nobyembre mas maulan, at kapag ipinatigil ng coast guard ang biyahe dahil sa bagyo, hindi rin kami bibiyahe. Kapag nangyari iyon, ililipat namin ang inyong petsa nang walang bayad, o ibabalik ang bayad sa mga gabing hindi kayo nakarating.",
    "faq.q3": "Puwede bang mag-cancel?",
    "faq.a3": "Walang sinisingil hangga't hindi namin kinukumpirma sa email. Pagkatapos noon, puwede kayong mag-cancel nang libre hanggang 14 na araw bago ang dating. Kapag mas malapit na, sisingilin namin ang unang gabi.",
    "faq.q4": "Puwede bang magsama ng mga bata?",
    "faq.a4": "Ginawa ang bawat villa para sa dalawang adulto, at walang puwang para sa dagdag na kama, kaya para lang sa isa o dalawang adulto ang stay.",
    "faq.q5": "May Wi-Fi at kuryente ba?",
    "faq.a5": "Galing sa solar panel ang kuryente, may backup na generator, at tuloy-tuloy ito buong gabi. May Wi-Fi sa kusina, pero wala sa mga villa. Karamihan ng bisita, natutuwa pa roon.",
    "faq.q6": "Kaya ba ng kusina ang espesyal naming pagkain?",
    "faq.a6": "Oo. Vegetarian, walang baboy, walang shellfish, may allergy: isulat lang sa request, at ibabagay ng kusina ang pamimili sa bangka sa umaga.",

    "close.h2": "Pumili ng gabi. Kami na ang bahala sa cove.",
    "close.p": "Dalawang gabi ang pinakamaikling stay. Walang sinisingil hangga't hindi namin kinukumpirma sa email.",
    "close.cta": "Tingnan ang petsa",

    "foot.1": "Kathang-isip ang Tala Cove at Isla Malinaw, ginawa para sa isang design test. Para sa ilustrasyon ang presyo, oras, availability at plano.",
    "foot.2": "Mga larawan sa <a href=\"https://unsplash.com\">Unsplash</a>: <a href=\"https://unsplash.com/photos/ZOIXPYfommc\">Cris Tagupa</a>, <a href=\"https://unsplash.com/photos/5DJogaWEUH4\">Jarno Colijn</a>, <a href=\"https://unsplash.com/photos/uvBRncKJcv0\">Jerry Kavan</a>, <a href=\"https://unsplash.com/photos/0Chryh2ALKU\">Bernd Dittrich</a>."
  };

  const KEY = "talacove.lang";
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
  const pairs = el => el.dataset.i18nAttr.split(";").map(p => p.split(":"));

  textNodes.forEach(el => { el._en = el.innerHTML; });
  attrNodes.forEach(el => { el._en = {}; pairs(el).forEach(([attr]) => { el._en[attr] = el.getAttribute(attr); }); });
  const enTitle = document.title;
  const toggle = document.getElementById("langToggle");

  function apply(lang) {
    const fil = lang === "fil";
    document.documentElement.lang = fil ? "fil" : "en";
    textNodes.forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = fil && FIL[k] != null ? FIL[k] : el._en;
    });
    attrNodes.forEach(el => pairs(el).forEach(([attr, k]) => {
      el.setAttribute(attr, fil && FIL[k] != null ? FIL[k] : el._en[attr]);
    }));
    document.title = fil ? FIL["doc.title"] : enTitle;
    toggle.textContent = fil ? "English" : "Filipino";
    toggle.lang = fil ? "en" : "fil";
    try { localStorage.setItem(KEY, fil ? "fil" : "en"); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent("tc:lang", { detail: fil ? "fil" : "en" }));
  }

  toggle.addEventListener("click", () => apply(document.documentElement.lang === "fil" ? "en" : "fil"));

  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* private mode */ }
  if (saved === "fil") apply("fil");
})();
