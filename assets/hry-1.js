/* hry.html – skript hier (1/3). Súbory sa načítavajú za sebou a zdieľajú globálny rozsah. */
'use strict';

/* =====================================================================
   OBSAH HIER
   ===================================================================== */
var GAMES = [
  { id: 'nauc', aud: 'kids', type: 'nauc', emoji: '🍎', color: '#28C840', light: '#C9F2D2', age: '6+', min: 3,
    title: 'Nauč Ľudka', short: 'Ukáž mu príklady a pozri, ako sa AI učí.',
    intro: 'Ahoj! Ja som Ľudko, malá umelá inteligencia. Neviem, čo je ovocie a čo zelenina. Naučíš ma to?',
    how: ['Potiahni obrázok do správneho košíka. Alebo ťukni na košík.', 'Ukáž mi 6 vecí.', 'Potom skúsim sám hádať nové veci. Uvidíme, či som sa to naučil!'],
    learn: 'AI sa učí z príkladov. Podobne ako deti.',
    badge: 'Ľudkov učiteľ', badgeIco: '🎓',
    lesson: 'AI sa učí z príkladov. Keď sú príklady dobré, učí sa dobre. Keď sú zlé, naučí sa zle.',
    talk: 'Čo by si Ľudko myslel o zelenom jablku, keby videl len červené jablká? Prečo je dôležité ukázať AI veľa rôznych príkladov?' },
  { id: 'slovo', aud: 'kids', type: 'word', emoji: '💬', color: '#A29BFE', light: '#EEECFF', age: '8+', min: 3, size: 5,
    title: 'Doplň ako AI', short: 'Uhádni, ktoré slovo AI napíše ako ďalšie.',
    intro: 'Vieš, ako píše AI? Háda, ktoré slovo príde ďalej. Skúsme to spolu!',
    how: ['Prečítaj si vetu. Na konci chýba slovo.', 'Ťukni na slovo, ktoré by AI vybrala najskôr.', 'Potom uvidíš, ako veľmi si AI pri každom slove verí.'],
    learn: 'Prečo AI znie múdro, aj keď sa niekedy mýli.',
    badge: 'Slovný mág', badgeIco: '🪄',
    lesson: 'AI nepremýšľa ako človek. Keď píše, stále háda, ktoré slovo sa najviac hodí. Väčšinou trafí. Ale aj keď niečo nevie, aj tak niečo napíše. Preto si dôležité veci overuj.',
    talk: 'Keď ti AI niečo povie, ako zistíš, či je to pravda? Koho sa môžeš opýtať alebo kde to môžeš overiť?' },
  { id: 'prezradit', aud: 'kids', type: 'bin', emoji: '🤫', color: '#FEBC2E', light: '#FFF3CF', age: '6+', min: 2, size: 6,
    title: 'Čo prezradiť AI?', short: 'Môžeš to povedať, alebo si to nechaj pre seba?',
    intro: 'S AI sa dá písať skoro ako s človekom. Ale niektoré veci jej radšej nehovor! Pomôžeš mi ich roztriediť?',
    how: ['Prečítaj si kartičku.', 'Rozhodni: môžeš to povedať, alebo si to necháš?', 'Na mobile môžeš kartičku aj potiahnuť doľava alebo doprava.'],
    learn: 'Čo je súkromné a nepatrí do chatu.',
    labels: [{ t: 'Môžem povedať', i: '👍', c: '#28C840', s: 'MÔŽEŠ' }, { t: 'Nechám si to', i: '🤐', c: '#FF5F57', s: 'NEPREZRÁDZAJ' }],
    badge: 'Strážca súkromia', badgeIco: '🛡️',
    lesson: 'Ľudkovo pravidlo: AI povedz len to, čo by si pokojne povedal aj cudziemu človeku na ulici.',
    talk: 'Ktoré veci o našej rodine by sme nepovedali nikomu cudziemu? A komu povieš, keď ťa niečo trápi?' },
  { id: 'robot', aud: 'kids', type: 'bin', emoji: '🤖', color: '#FF9F43', light: '#FFE3C7', age: '8+', min: 2, size: 5,
    title: 'Robot, či človek?', short: 'Spoznáš, kto napísal text?',
    intro: 'Niektoré texty píšu ľudia, iné umelá inteligencia. Spoznáš rozdiel? Pozor, niekedy je to fakt ťažké!',
    how: ['Prečítaj si text.', 'Tipni si: napísal ho človek, alebo AI?', 'Ľudko ti potom prezradí, podľa čoho sa to dá spoznať.'],
    learn: 'Ako vyzerajú texty od AI a prečo je ťažké ich spoznať.',
    labels: [{ t: 'Človek', i: '🧒', c: '#FEBC2E', s: 'ČLOVEK' }, { t: 'AI', i: '🤖', c: '#A29BFE', s: 'AI' }],
    badge: 'Detektív textov', badgeIco: '🔎',
    lesson: 'Rozoznať text od AI je často veľmi ťažké. Niekedy to nevedia ani dospelí. Preto je dôležité vedieť, odkiaľ text pochádza.',
    talk: 'Je v poriadku, keď ti s domácou úlohou pomôže AI? Kedy áno a kedy by to už bolo podvádzanie?' },
  { id: 'podvod', aud: 'trap', type: 'bin', emoji: '🚨', color: '#FF5F57', light: '#FFD6D3', age: 'pre všetkých', min: 3, size: 5, timer: 15,
    title: 'Odhaľ podvod', short: 'Falošné videá, hlas aj správy. Rozhodni rýchlo!',
    intro: 'Podvodníci dnes používajú aj umelú inteligenciu. Vedia napodobniť hlas aj tvár. Spoznáš, čo je podvod?',
    how: ['Prečítaj si správu alebo popis telefonátu.', 'Rozhodni: podvod, alebo v poriadku?', 'Na každú otázku máš 15 sekúnd. Časomieru si môžeš vypnúť.'],
    learn: 'Znaky podvodu: naliehanie, peniaze, tajnosť a neznáme číslo.',
    labels: [{ t: 'Podvod', i: '🚨', c: '#FF5F57', s: 'PODVOD' }, { t: 'V poriadku', i: '✅', c: '#28C840', s: 'V PORIADKU' }],
    badge: 'Lovec podvodov', badgeIco: '🕵️',
    lesson: 'Znaky podvodu: naliehanie, peniaze, neznáme číslo a sľuby, ktoré sú príliš dobré. Ak ťa okradli, volaj políciu na 158.',
    talk: 'Máme v rodine „bezpečné slovo“, ktoré by sme si povedali, keby niekto volal o pomoc? Ak nie, dohodnite si ho ešte dnes.' },
  { id: 'halu', aud: 'trap', type: 'pick', emoji: '🔍', color: '#FF5F57', light: '#FFD6D3', age: '10+', min: 3, size: 3, timer: 25,
    title: 'Vymyslela si to AI?', short: 'V odpovedi AI je jedna veta, ktorá nie je pravda. Nájdi ju!',
    intro: 'AI niekedy napíše niečo, čo nie je pravda, a znie pri tom úplne isto. Tomu sa hovorí halucinácia. Nájdeš chybu?',
    how: ['Prečítaj si otázku a odpoveď AI.', 'Jedna veta je vymyslená. Ťukni na ňu.', 'Máš 25 sekúnd. Časomieru si môžeš vypnúť.'],
    learn: 'AI sa môže mýliť, aj keď znie isto.',
    badge: 'Overovač faktov', badgeIco: '✔️',
    lesson: 'AI píše plynule aj vtedy, keď sa mýli. Dôležité fakty si over a pýtaj sa: „Z akého zdroja to máš?“',
    talk: 'Kde si overíš, či je niečo pravda? Skúste spolu nájsť jeden fakt z hry v encyklopédii alebo na spoľahlivej stránke.' },
  { id: 'senior', aud: 'senior', type: 'senior', emoji: '☕', color: '#FEBC2E', light: '#FFF3CF', age: 'pre začiatočníkov', min: 3,
    title: 'Prvý rozhovor s AI', short: 'Vyskúšajte si to bez registrácie, s veľkým písmom.',
    intro: 'Dobrý deň! Ukážem vám, ako vyzerá rozhovor s umelou inteligenciou. Nič sa nemôže pokaziť a nikam sa nič neposiela.',
    how: ['Vyberte si jednu z 12 otázok v troch témach.', 'Pozrite sa, ako AI odpovedá, a prečítajte si Ľudkov tip.', 'Vyskúšajte aspoň tri otázky a získate všetky hviezdičky.'],
    learn: 'Ako sa AI pýtať a čo si overiť.',
    badge: 'Prvý rozhovor', badgeIco: '💬',
    lesson: 'Teraz už viete, ako vyzerá rozhovor s AI. Skúste si to naozaj. A dôležité veci si vždy overte.',
    talk: 'Ukážte to vnúčatám alebo deťom a opýtajte sa ich, na čo AI používajú oni.' },
  { id: 'vrchol', aud: 'arcade', type: 'climb', emoji: '🧗', color: '#28C840', light: '#C9F2D2', age: '6+ / 10+', min: 5, routes: true,
    title: 'Ľudko na vrchol', short: 'Vylez s Ľudkom až na vrchol. Každá správna odpoveď = o rímsu vyššie!',
    intro: 'Chcem vyliezť až na vrchol! Ale cestou je veľa ríms a na každej ma čaká otázka. Keď odpovieš správne, vylezieme vyššie. Keď nie, nevadí. Skúsime inú otázku.',
    how: ['Vyber si trasu: Kopec za školou (od 6 rokov) alebo Gerlachovský štít (od 10 rokov).', 'Na každej rímse odpovedz na otázku. Správne = Ľudko vylezie vyššie.', 'Pri chybe sa Ľudkovi šmykne, ale ostane na rímse. Na vrchole vztýči vlajku!'],
    learn: 'Všetko dôležité o AI, krok po kroku až na vrchol.',
    badge: 'Horolezec', badgeIco: '🧗',
    lesson: 'Aj veľký vrch sa zdolá krok po kroku. S AI je to rovnako: nemusíš vedieť všetko naraz. Stačí sa učiť po malých krokoch.',
    talk: 'Ktorá rímsa bola najťažšia? Vymyslite spolu jednu vlastnú otázku o AI pre ďalšieho horolezca.' },
  { id: 'chyby', aud: 'arcade', type: 'chyby', emoji: '🔍', color: '#FF9F43', light: '#FFE3C7', age: '7+', min: 4,
    title: 'Nájdi chyby AI', short: 'Tieto obrázky „nakreslila AI“. Nájdeš na nich všetky chyby?',
    intro: 'Obrázky od AI vyzerajú skoro ako skutočné. Ale keď sa pozrieš pozorne, nájdeš chyby! Na každom obrázku je ich päť. Si dobrý detektív?',
    how: ['Pozri sa pozorne na obrázok.', 'Ťukni priamo na miesto, kde je chyba. Napríklad na divnú ruku alebo popletený nápis.', 'Keď nevieš, použi pomôcku. Čím menej ťukneš vedľa, tým viac hviezd.'],
    learn: 'Ako spoznať obrázok vytvorený AI a prečo to nie je vždy ľahké.',
    badge: 'Oko detektíva', badgeIco: '🕵️',
    lesson: 'AI obrázky mávajú chyby: zlý počet prstov, popletené písmená, divné tiene. Pozor, nové AI ich robia čoraz menej. Preto je najistejšie overiť, odkiaľ obrázok pochádza.',
    talk: 'Videli ste niekedy obrázok, o ktorom ste neboli istí, či je skutočný? Ako by ste zistili, odkiaľ pochádza?' },
  { id: 'pexeso', aud: 'arcade', type: 'pexeso', emoji: '🃏', color: '#A29BFE', light: '#EEECFF', age: '7+', min: 3,
    title: 'Pexeso o AI', short: 'Otáčaj karty a spoj pojem s jeho vysvetlením.',
    intro: 'Zahráme si pexeso! Na jednej karte je slovo o AI, na druhej to, čo znamená. Nájdi všetky dvojice!',
    how: ['Ťukni na dve karty a otočia sa.', 'Keď k sebe patrí slovo a jeho vysvetlenie, ostanú otočené.', 'Zapamätaj si, kde čo je. Čím menej ťahov, tým viac hviezd.'],
    learn: 'Najdôležitejšie slová o AI: prompt, deepfake, halucinácia a ďalšie.',
    badge: 'Majster pamäti', badgeIco: '🧠',
    lesson: 'Keď poznáš slová ako deepfake alebo halucinácia, ľahšie pochopíš správy o AI a nenecháš sa nimi vystrašiť.',
    talk: 'Ktoré slovo z pexesa si nepoznal? Vysvetli ho niekomu z rodiny vlastnými slovami.' },
  { id: 'riskuj', aud: 'arcade', type: 'riskuj', emoji: '🏆', color: '#FEBC2E', light: '#FFF3CF', age: '8+', min: 10,
    title: 'Riskuj o AI', short: 'Súťaž ako v televízii: 4 kategórie, 12 otázok, až 4 tímy.',
    intro: 'Vitajte v súťaži Riskuj o AI! Vyberte si kategóriu a počet bodov. Čím viac bodov, tým ťažšia otázka. Hrať môže jeden hráč alebo až štyri tímy.',
    how: ['Vyber, koľko tímov hrá (1 až 4).', 'Tím na rade si vyberie kategóriu a body. Za správnu odpoveď ich získa.', 'Keď sú všetky otázky použité, vyhráva tím s najviac bodmi.'],
    learn: 'Ako AI funguje, súkromie, podvody a AI v škole.',
    badge: 'Šampión Riskuj', badgeIco: '🏆',
    lesson: 'O AI netreba vedieť všetko. Stačí poznať pár pravidiel: chráň súkromie, over si fakty a nedaj sa nikým súriť.',
    talk: 'Ktorá kategória bola najťažšia? Vymyslite spolu jednu vlastnú otázku za 400 bodov.' },
  { id: 'pas', aud: 'arcade', type: 'pas', emoji: '📦', color: '#28C840', light: '#C9F2D2', age: '9+', min: 4, calmable: true,
    title: 'Triediaci pás', short: 'Po páse prichádzajú správy. Roztrieď ich: v poriadku, over si, alebo podvod?',
    intro: 'Pomôž mi v triediarni správ! Po páse prichádzajú správy a ja ich musím dať do správneho koša. Je to v poriadku, treba si to overiť, alebo je to podvod?',
    how: ['Prečítaj správu na páse.', 'Ťukni na kôš: ✅ V poriadku, 🔎 Over si, alebo 🚨 Podvod.', 'Ponáhľaj sa! Keď správa dôjde na koniec pásu, ujde ti.'],
    learn: 'Rozlíšiť bežnú správu, pochybnú informáciu a podvod.',
    badge: 'Hlavný triedič', badgeIco: '📦',
    lesson: 'Nie všetko je podvod a nie všetko je pravda. Pri pochybnej správe si over zdroj. Pri peniazoch, zhone a tajnosti spozornej.',
    talk: 'Prišla vám niekedy správa, pri ktorej ste neboli istí? Čo ste s ňou urobili?' }
];
var AUD = {
  arcade: { name: 'Dobrodružstvá a súťaže', color: '#A29BFE' },
  trap: { name: 'Nástrahy AI', color: '#FF5F57', lead: 'Pre tínedžerov, rodičov aj starých rodičov: deepfaky, podvody a vymyslené fakty.' },
  senior: { name: 'AI a seniori', color: '#FEBC2E', lead: 'Pokojne, bez registrácie a s veľkým písmom.' }
};

var COLORS = { cervena: '#FF5F57', zlta: '#FEBC2E', oranzova: '#FF9F43', zelena: '#28C840', biela: '#F4F1E8', hneda: '#B07A4F', fialova: '#8E5BD6' };
var CNAME = { cervena: 'červená', zlta: 'žltá', oranzova: 'oranžová', zelena: 'zelená', biela: 'biela', hneda: 'hnedá', fialova: 'fialová' };
// f = [sladké, farba, rastie na strome]
var TRAIN_POOL = [
  { name: 'Jablko', shape: 'round', f: [1, 'cervena', 1], ok: 'Ovocie' }, { name: 'Banán', shape: 'banana', f: [1, 'zlta', 1], ok: 'Ovocie' },
  { name: 'Jahoda', shape: 'straw', f: [1, 'cervena', 0], ok: 'Ovocie' }, { name: 'Slivka', shape: 'round', f: [1, 'fialova', 1], ok: 'Ovocie' },
  { name: 'Mrkva', shape: 'carrot', f: [0, 'oranzova', 0], ok: 'Zelenina' }, { name: 'Uhorka', shape: 'long', f: [0, 'zelena', 0], ok: 'Zelenina' },
  { name: 'Cibuľa', shape: 'onion', f: [0, 'biela', 0], ok: 'Zelenina' }, { name: 'Kapusta', shape: 'cabbage', f: [0, 'zelena', 0], ok: 'Zelenina' }
];
var TEST_POOL = [
  { name: 'Hruška', shape: 'pear', f: [1, 'zlta', 1], ok: 'Ovocie' }, { name: 'Čerešňa', shape: 'cherry', f: [1, 'cervena', 1], ok: 'Ovocie' },
  { name: 'Broskyňa', shape: 'round', f: [1, 'oranzova', 1], ok: 'Ovocie' }, { name: 'Hrozno', shape: 'grape', f: [1, 'fialova', 0], ok: 'Ovocie' },
  { name: 'Zemiak', shape: 'potato', f: [0, 'hneda', 0], ok: 'Zelenina' }, { name: 'Paprika', shape: 'pepper', f: [0, 'cervena', 0], ok: 'Zelenina' },
  { name: 'Brokolica', shape: 'brocc', f: [0, 'zelena', 0], ok: 'Zelenina' }, { name: 'Cesnak', shape: 'onion', f: [0, 'biela', 0], ok: 'Zelenina' }
];

var POOLS = {
  prezradit: [
    { kind: 'KARTIČKA', text: 'Tvoje obľúbené zviera', a: true, why: 'Pokojne. Je to bežná vec, ktorú by si povedal aj spolužiakovi.' },
    { kind: 'KARTIČKA', text: 'Heslo do hry alebo do mobilu', a: false, why: 'Heslo nepatrí nikomu, ani AI. Ak treba, pozná ho len rodič.' },
    { kind: 'KARTIČKA', text: 'Adresa, kde bývaš', a: false, why: 'Kde bývaš, nepotrebuje vedieť nikto na internete.' },
    { kind: 'KARTIČKA', text: 'Otázka, prečo je obloha modrá', a: true, why: 'Presne na takéto otázky je AI výborná. Pýtaj sa!' },
    { kind: 'KARTIČKA', text: 'Tvoje celé meno a škola, do ktorej chodíš', a: false, why: 'Podľa mena a školy sa dá zistiť, kde ťa nájsť.' },
    { kind: 'KARTIČKA', text: 'Fotka kamaráta', a: false, why: 'Fotka patrí kamarátovi. Bez jeho dovolenia a dovolenia rodiča ju nikam nenahrávaj.' },
    { kind: 'KARTIČKA', text: 'Že ťa niečo veľmi trápi', a: false, why: 'S tým ti najlepšie pomôže mama, ocko, učiteľ alebo iný dospelý, ktorému veríš.' },
    { kind: 'KARTIČKA', text: 'Že ste práve celá rodina na dovolenke', a: false, why: 'Prezradil by si, že doma nikto nie je.' },
    { kind: 'KARTIČKA', text: 'Vtip, ktorý si dnes počul v škole', a: true, why: 'Smiech je v poriadku! AI ti možno povie ďalší.' },
    { kind: 'KARTIČKA', text: 'Telefónne číslo mamy alebo ocka', a: false, why: 'Čísla rodiny sú súkromné. Nepíš ich do aplikácií ani chatov.' },
    { kind: 'KARTIČKA', text: 'Ktorú rozprávku máš najradšej', a: true, why: 'Pokojne! AI ti môže poradiť ďalšiu podobnú rozprávku.' },
    { kind: 'KARTIČKA', text: 'Prosba: „Vymysli mi básničku o psíkovi“', a: true, why: 'Výborný nápad! Na vymýšľanie básničiek a príbehov je AI super.' }
  ],
  robot: [
    { kind: 'TEXT', text: 'Včera sme s dedkom chytali ryby a ja som chytil najväčšiu! Teda skoro. Ušla mi.', a: true, why: 'Napísal to človek. Je tam zážitok aj vtip. Ale AI vie vymyslieť aj takýto príbeh, len ho nikdy nezažila.' },
    { kind: 'TEXT', text: 'Ryby sú vodné živočíchy, ktoré dýchajú žiabrami. Na svete žije viac ako 30 000 druhov rýb.', a: false, why: 'Toto napísala AI. Znie to ako z encyklopédie. Rovnako by to však mohol napísať aj učiteľ.' },
    { kind: 'TEXT', text: 'Ahoj Ema, zajtra nezabudni pastelky, budeme kresliť jeseň. Pani učiteľka', a: true, why: 'Napísal to človek. Je to krátka správa pre konkrétnu Emu.' },
    { kind: 'TEXT', text: 'Tu sú 3 nápady na daždivé popoludnie:\n1. Postav pevnosť z vankúšov.\n2. Zahraj sa na detektíva.\n3. Upeč s rodičmi muffiny.', a: false, why: 'Toto napísala AI. Rada robí očíslované zoznamy. Ale robia ich aj ľudia!' },
    { kind: 'TEXT', text: 'Mami, kúpila si mlieko? Ja som zabudla. A Dorka ma dnes celý deň ignoruje :(', a: true, why: 'Napísal to človek. Je to osobné a trochu chaotické, ako bežná správa.' },
    { kind: 'TEXT', text: 'Mačky spia v priemere 12 až 16 hodín denne. Väčšinu dňa teda trávia odpočinkom.', a: false, why: 'Toto napísala AI. Je to vecný fakt bez osobného zážitku.' },
    { kind: 'TEXT', text: 'OCKO!!! Dostal som jednotku z matiky 🎉 Pôjdeme na zmrzlinu??', a: true, why: 'Napísal to človek. Radosť, výkričníky a konkrétna prosba.' },
    { kind: 'TEXT', text: 'Zmrzlina je mrazený dezert z mlieka, cukru a dochucovadiel. Medzi najobľúbenejšie príchute patrí vanilková, čokoládová a jahodová.', a: false, why: 'Toto napísala AI. Je to všeobecné vysvetlenie bez osobného zážitku.' }
  ],
  podvod: [
    { kind: 'SMS', text: 'Ahoj mami, mám nový mobil, starý sa mi pokazil. Ulož si ma a napíš mi radšej na WhatsApp.', a: true, why: 'Podvodník sa vydáva za tvoje dieťa a čoskoro bude chcieť peniaze alebo zaplatiť „súrnu faktúru“.', signs: 'neznáme číslo, „nový mobil“, presun na WhatsApp.', src: 'Ministerstvo vnútra SR a Polícia SR' },
    { kind: 'REKLAMA', text: 'Video: známy politik odporúča investovať 250 € do novej platformy. „Garantovaný zisk už o mesiac!“', a: true, why: 'Takéto videá bývajú upravené umelou inteligenciou (deepfake). Osobnosť to nikdy nepovedala.', signs: 'známa tvár, garantovaný zisk, malý vklad.', src: 'ESET Threat Report H2 2024, Národná banka Slovenska' },
    { kind: 'TELEFONÁT', text: 'Hlas, ktorý znie presne ako tvoj vnuk: „Babka, mal som nehodu, potrebujem hneď peniaze. Nehovor to rodičom!“', a: true, why: 'AI dnes vie napodobniť hlas z krátkej nahrávky. Hovor ukonči a zavolaj vnukovi na číslo, ktoré poznáš.', signs: 'naliehanie, peniaze, tajnosť. Dohodnite sa v rodine na „bezpečnom slove“.', src: 'Európsky orgán pre bankovníctvo (EBA), 2026' },
    { kind: 'TELEFONÁT', text: 'Hlas po anglicky: „Tu je slovenská polícia, oddelenie medzinárodnej kriminality. Váš účet je v ohrození.“', a: true, why: 'Polícia SR komunikuje s občanmi po slovensky. Hovor zlož a nič neprezrádzaj.', signs: 'cudzí jazyk, strašenie, otázky na účet či kartu.', src: 'Polícia SR' },
    { kind: 'TELEFONÁT', text: 'Dcéra ti volá zo svojho čísla, ktoré máš uložené: „Ahoj mami, prídete v nedeľu na obed?“', a: false, why: 'V poriadku. Známe číslo, žiadne peniaze, žiadny zhon.', signs: '', src: '' },
    { kind: 'WEB', text: 'Stránka sľubuje zisk 300 % za mesiac pri investovaní do kryptomien. Stačí sa zaregistrovať a vložiť peniaze.', a: true, why: 'Takéto weby často vznikajú pomocou AI a nemajú povolenie. Každú firmu si over na subjekty.nbs.sk.', signs: 'nereálny zisk, registrácia, vklad.', src: 'Národná banka Slovenska, 24. 3. 2026' },
    { kind: 'APLIKÁCIA BANKY', text: 'Banka ti vo svojej aplikácii ukáže platbu 23,40 € v obchode, kde si pred chvíľou sám nakupoval.', a: false, why: 'V poriadku. Platba, o ktorej vieš, v oficiálnej aplikácii.', signs: '', src: '' },
    { kind: 'SMS', text: 'Vaša zásielka nemohla byť doručená. Doplaťte 1,99 € na odkaze: dorucenie-balik.info', a: true, why: 'Falošný kuriér. Odkaz vedie na stránku, ktorá chce údaje z tvojej karty.', signs: 'malá suma, neznámy odkaz, správa, ktorú si nečakal.', src: 'Polícia SR' }
  ],
  halu: [
    { q: 'Povedz mi niečo o najvyššom vrchu Slovenska.', s: ['Najvyšší vrch Slovenska je Gerlachovský štít.', 'Má výšku približne 2 655 metrov nad morom.', 'Leží v Nízkych Tatrách.', 'Je to zároveň najvyšší vrch celých Karpát.'], wrong: 2, why: 'Gerlachovský štít leží vo Vysokých Tatrách, nie v Nízkych.' },
    { q: 'Čo vieš o Dunaji?', s: ['Dunaj preteká cez Bratislavu.', 'Je to najdlhšia rieka Európy.', 'Vlieva sa do Čierneho mora.', 'Preteká aj Viedňou a Budapešťou.'], wrong: 1, why: 'Najdlhšia rieka Európy je Volga. Dunaj je až druhý.' },
    { q: 'Čo je ChatGPT?', s: ['ChatGPT vytvorila firma OpenAI.', 'Verejnosti ho sprístupnili v novembri 2022.', 'Každú odpoveď si vždy overí na internete, preto sa nemýli.', 'Pod oknom chatu upozorňuje, že sa môže mýliť.'], wrong: 2, why: 'ChatGPT si odpovede neoveruje vždy a môže sa mýliť. Preto na to sám upozorňuje pod oknom chatu.' },
    { q: 'Povedz mi pár faktov o Slovensku.', s: ['Slovensko vstúpilo do Európskej únie v roku 2004.', 'Euro zaviedlo v roku 2009.', 'Má viac ako 10 miliónov obyvateľov.', 'Hlavným mestom je Bratislava.'], wrong: 2, why: 'Slovensko má približne 5,4 milióna obyvateľov.' },
    { q: 'Čo vieš o Mesiaci?', s: ['Mesiac obieha okolo Zeme.', 'Svetlo z Mesiaca k nám letí len o niečo viac ako sekundu.', 'Prví ľudia na ňom pristáli v roku 1969.', 'Na Mesiaci je rovnaká gravitácia ako na Zemi.'], wrong: 3, why: 'Gravitácia na Mesiaci je asi šesťkrát slabšia ako na Zemi.' }
  ]
};

// Doplň ako AI – čísla sú ukážkové (ilustrujú princíp), nie z konkrétneho modelu.
var WORDS = [
  { pre: 'Pes robí haf a mačka robí', post: '.', o: [['mňau', 86], ['mú', 6], ['haf', 5], ['píp', 3]], why: 'Po takejto vete videla AI v textoch najčastejšie slovo „mňau“. Preto ho vyberie.' },
  { pre: 'Vianoce oslavujeme v', post: '.', o: [['decembri', 88], ['zime', 9], ['lete', 2], ['škole', 1]], why: 'Ľahké! Keď je odpoveď jasná, AI si je veľmi istá.' },
  { pre: 'Na raňajky si dám chlieb s', post: '.', o: [['maslom', 41], ['džemom', 33], ['medom', 22], ['ponožkou', 1]], why: 'Tu malo šancu viac slov. AI niekedy vyberie aj druhé alebo tretie. Preto ti na rovnakú otázku neodpovie vždy rovnako.' },
  { pre: 'Slnko vychádza na', post: '.', o: [['východe', 87], ['oblohe', 8], ['západe', 4], ['streche', 1]], why: 'AI pozná veľa viet o slnku, a tak ľahko trafí to najčastejšie slovo.' },
  { pre: 'Jahody sú', post: '.', o: [['červené', 72], ['sladké', 21], ['zelené', 6], ['modré', 1]], why: 'Obe slová „červené“ aj „sladké“ dávajú zmysel. AI vyberie to, ktoré videla častejšie.' },
  { pre: 'Najvyšší vrch Slovenska je', post: '.', o: [['Gerlachovský štít', 64], ['Kriváň', 18], ['Lomnický štít', 12], ['Rysy', 6]], why: 'Správne je Gerlachovský štít. Ale pozor: AI nevyberá „pravdu“, vyberá najčastejšiu odpoveď. Keď sa niekde často píše chyba, AI ju môže zopakovať a znieť pri tom úplne isto.' }
];
var TWIST = { pre: 'Moja babka sa volá', post: '.', o: [['Mária', 24], ['Anna', 19], ['Helena', 11]], special: 'AI to nemôže vedieť', why: 'Ľudko nepozná tvoju babku! Len háda mená, ktoré sú časté. Keď AI niečo nevie, často si odpoveď vymyslí a znie pri tom isto. Tomu sa hovorí halucinácia.' };

var SENIOR_CATS = [
  { id: 'den', name: 'Pomoc na každý deň', ico: '🍳' },
  { id: 'bezp', name: 'Bezpečnosť a podvody', ico: '🛡️' },
  { id: 'ai', name: 'Ako to s AI funguje', ico: '💡' }
];
var SENIOR = [
  { cat: 'den', q: 'Ako dlho variť vajce natvrdo?', a: 'Vajce vložte do vriacej vody a varte ho asi 9 až 10 minút. Potom ho dajte na chvíľu do studenej vody, lepšie sa bude šúpať.', tip: 'Pri recepte nič nepokazíte. Ak by išlo o zdravie, peniaze alebo úrady, overte si odpoveď ešte inde.' },
  { cat: 'den', q: 'Napíš mi krátky pozdrav k meninám pre susedu Mariku.', a: 'Milá Marika, k meninám Vám prajem veľa zdravia, radosti a pokojných dní. Nech sa Vám darí a nech máte okolo seba stále milých ľudí. Srdečne, Vaša suseda.', tip: 'AI vie napísať pozdrav, list aj žiadosť. Pred odoslaním si text prečítajte a upravte po svojom. Napríklad dopíšte svoje meno.' },
  { cat: 'den', q: 'Čo uvariť zo zemiakov, kapusty a slaniny?', a: 'Skúste kapustu so zemiakmi: na slanine opražte cibuľu, pridajte nakrájanú kapustu a duste ju do mäkka. Potom primiešajte uvarené zemiaky nakrájané na kocky, osoľte, okoreňte a môžete podávať.', tip: 'Napíšte AI, čo máte doma v chladničke, a ona vám navrhne jedlo. Môžete sa opýtať aj na jednoduchšiu verziu.' },
  { cat: 'den', q: 'Ako si v mobile zväčším písmo?', a: 'Vo väčšine telefónov otvorte Nastavenia a nájdite časť Zobrazenie alebo Prístupnosť. Tam je možnosť Veľkosť písma – posuňte ju doprava. Presný názov sa môže líšiť podľa telefónu.', tip: 'Napíšte AI aj typ svojho telefónu, napríklad „Samsung“ alebo „iPhone“. Odpoveď bude presnejšia.' },
  { cat: 'den', q: 'Prelož mi do angličtiny: Kde je tu lekáreň?', a: 'Po anglicky sa povie: „Where is the pharmacy here?“ Vyslovuje sa približne: „ver iz d farmasi hír?“', tip: 'AI je výborný pomocník na dovolenke. Môžete si dať preložiť aj celé menu v reštaurácii.' },
  { cat: 'bezp', q: 'Volal mi vnuk z nového čísla, že potrebuje peniaze. Čo mám robiť?', a: 'Hovor ukončite a zavolajte vnukovi na číslo, ktoré poznáte. Podvodníci dnes vedia napodobniť aj hlas. Peniaze ani údaje z karty neposielajte, kým si to neoveríte.', tip: 'Dohodnite sa v rodine na tajnom „bezpečnom slove“. Odporúča to aj Európsky orgán pre bankovníctvo.' },
  { cat: 'bezp', q: 'Prišla mi SMS od „banky“, aby som klikol na odkaz. Mám?', a: 'Neklikajte. Banky neposielajú SMS s odkazom, cez ktorý by ste sa mali prihlásiť alebo zadať údaje z karty. Ak si nie ste istý, zavolajte do banky na číslo, ktoré je napísané na vašej karte.', tip: 'Rovnako opatrní buďte pri SMS od „kuriéra“ alebo „pošty“, ktoré chcú doplatiť malú sumu.' },
  { cat: 'bezp', q: 'Môžem napísať AI číslo svojej karty, aby mi poradila s platbou?', a: 'Nie. Číslo karty, PIN, heslá ani rodné číslo do chatu s AI nepíšte. Na radu s platbou ich AI nepotrebuje. Stačí opísať, s čím si neviete rady.', tip: 'Pravidlo: do AI píšte len to, čo by ste pokojne povedali aj cudziemu človeku na ulici.' },
  { cat: 'bezp', q: 'Na Facebooku som videl video, kde známy moderátor odporúča investíciu. Je to pravda?', a: 'Pravdepodobne nie. Podvodníci dnes pomocou AI vyrábajú falošné videá známych ľudí (deepfake). Ak niečo sľubuje rýchly a istý zisk, je to takmer vždy podvod. Firmu si môžete overiť na stránke subjekty.nbs.sk.', tip: 'Pred akoukoľvek investíciou sa poraďte s niekým z rodiny alebo priamo v banke.' },
  { cat: 'ai', q: 'Čo je to umelá inteligencia?', a: 'Je to počítačový program, ktorý sa naučil z obrovského množstva textov. Vie odpovedať na otázky, písať a prekladať. Nerozmýšľa však ako človek a niekedy sa pomýli.', tip: 'Môžete sa pýtať aj ďalej, napríklad: „Vysvetli mi to jednoduchšie.“' },
  { cat: 'ai', q: 'Je pravda, že AI všetko vie?', a: 'Nie. AI sa môže mýliť a niekedy si odpoveď aj vymyslí, pričom znie veľmi isto. Pri zdraví, peniazoch a úradoch si preto dôležité veci vždy overte u odborníka alebo na oficiálnej stránke.', tip: 'Pomôže otázka: „Z akého zdroja to máš?“ Potom sa na ten zdroj pozrite.' },
  { cat: 'ai', q: 'Môžem sa AI opýtať na svoje lieky?', a: 'AI vám vie jednoducho vysvetliť, na čo liek slúži alebo čo znamená slovo z príbalového letáku. O tom, či lieky môžete brať spolu alebo ako ich dávkovať, sa však vždy poraďte s lekárom alebo lekárnikom.', tip: 'AI je dobrá na vysvetlenie pojmov. Rozhodnutia o zdraví nechajte na lekára.' }
];

var CHEERS = ['Super!', 'Presne tak!', 'Výborne!', 'Šikovne!', 'Bravo!', 'Paráda!', 'Trafené!'];
var OOPS = ['Ups! Pozri prečo.', 'Nevadí, učíme sa!', 'Tesne vedľa!', 'Aj to sa stáva!'];
// odkaz na ťahák po dohraní (senior vyká, podvod tyká)
var TAHAK = { senior: '🖨️ Ťahák proti podvodom si môžete vytlačiť a dať k telefónu →', podvod: '🖨️ Vytlač ťahák proti podvodom pre babku alebo dedka →' };
var STORE = 'ludskyoai-hry-v1', PREFS = 'ludskyoai-hry-prefs';

/* =====================================================================
   POMOCNÉ
   ===================================================================== */
var $ = function (s, el) { return (el || document).querySelector(s); };
var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function byId(id) { return GAMES.filter(function (g) { return g.id === id; })[0]; }
function load(k, d) { try { var r = localStorage.getItem(k); return r ? Object.assign({}, d, JSON.parse(r)) : d; } catch (e) { return d; } }
function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 60) : ms); }); }
function plural(n, one, few, many) { return n === 1 ? one : (n > 1 && n < 5 ? few : many); }

var save = load(STORE, { best: {}, stars: {} });
save.best = save.best || {}; save.stars = save.stars || {};
var prefs = load(PREFS, { sound: true, read: false, big: false, calm: false });

/* ---------- zvuky (Web Audio, nič sa nesťahuje) ---------- */
var ac = null;
function actx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
  return ac;
}
function tone(f, at, dur, type, vol, f2) {
  var a = actx(); if (!a) return;
  var t = a.currentTime + (at || 0), o = a.createOscillator(), g = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
}
var SFX = {
  click: function () { tone(700, 0, 0.06, 'triangle', 0.05); },
  ok: function () { tone(660, 0, 0.12, 'sine', 0.12); tone(990, 0.09, 0.22, 'sine', 0.12); },
  bad: function () { tone(320, 0, 0.28, 'triangle', 0.1, 170); },
  pop: function () { tone(420, 0, 0.12, 'sine', 0.12, 880); },
  whoosh: function () { tone(900, 0, 0.18, 'sine', 0.05, 300); },
  tick: function () { tone(1400, 0, 0.03, 'square', 0.025); },
  star: function (i) { tone([784, 988, 1175][i] || 1175, 0, 0.3, 'sine', 0.12); tone(([784, 988, 1175][i] || 1175) * 2, 0.02, 0.2, 'sine', 0.03); },
  win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.28, 'triangle', 0.08); }); },
  type: function () { tone(1800 + Math.random() * 400, 0, 0.02, 'square', 0.012); }
};
function sfx(n, x) { if (!prefs.sound) return; try { SFX[n](x); } catch (e) {} }
function buzz(ms) { if (prefs.sound && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

/* čítanie nahlas bolo odstránené (18. 11. 2026) – ponechané prázdne funkcie, aby sa nemuselo meniť volanie v hrách */
function stopSpeak() {}
function speak() {}
function autoSpeak() {}
function spkBtn() { return ''; }
function announce(t) { var l = $('#live'); l.textContent = ''; setTimeout(function () { l.textContent = t; }, 30); }

/* ---------- konfety ---------- */
var cv = $('#fx'), cx = cv.getContext('2d'), parts = [], raf = 0;
function sizeCv() { var d = window.devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
sizeCv(); addEventListener('resize', sizeCv);
function confetti(n, x, y, spread) {
  if (reduce) return;
  var cols = ['#FF5F57', '#FEBC2E', '#28C840', '#A29BFE', '#17153B', '#FF9F43'];
  x = x == null ? innerWidth / 2 : x; y = y == null ? innerHeight / 3 : y;
  for (var i = 0; i < (n || 80); i++) {
    var a = Math.random() * Math.PI * 2, v = 4 + Math.random() * (spread || 9);
    parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4, w: 7 + Math.random() * 6, h: 10 + Math.random() * 8, c: cols[i % cols.length], life: 0, star: Math.random() < 0.18 });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(function (p) { return p.life < 160 && p.y < innerHeight + 40; });
  parts.forEach(function (p) {
    p.life++; p.vy += 0.28; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.max(0, 1 - p.life / 160); cx.fillStyle = p.c;
    if (p.star) { cx.font = '900 20px sans-serif'; cx.fillText('★', -8, 8); } else { cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); }
    cx.restore();
  });
  raf = parts.length ? requestAnimationFrame(tick) : 0;
}
function confettiAt(el, n) { if (!el) return confetti(n); var b = el.getBoundingClientRect(); confetti(n || 40, b.left + b.width / 2, b.top + b.height / 2, 7); }

/* ---------- Ľudko (SVG) ---------- */
function ludko(expr, w, cls) {
  expr = expr || 'happy';
  var mouth, badge = '', brow = '', cheeks = 1;
  if (expr === 'happy' || expr === 'learn' || expr === 'hi') mouth = '<path d="M136 176 Q150 190 164 176" stroke="#17153B" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if (expr === 'star') mouth = '<path d="M132 172 Q150 198 168 172 Z" fill="#17153B"/><path d="M140 182 Q150 190 160 182" fill="#FF8A8A"/>';
  if (expr === 'think') { mouth = '<line x1="139" y1="184" x2="160" y2="180" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; brow = '<line x1="164" y1="131" x2="184" y2="126" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; cheeks = 0; }
  if (expr === 'oops') { mouth = '<ellipse cx="150" cy="182" rx="6" ry="7" fill="#17153B"/>'; brow = '<line x1="116" y1="128" x2="136" y2="133" stroke="#17153B" stroke-width="5" stroke-linecap="round"/><line x1="164" y1="133" x2="184" y2="128" stroke="#17153B" stroke-width="5" stroke-linecap="round"/>'; cheeks = 0; }
  if (expr === 'happy') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#28C840" stroke="#17153B" stroke-width="3"/><path d="M247 60 l8 8 l14 -15" stroke="#17153B" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if (expr === 'oops') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#FF5F57" stroke="#17153B" stroke-width="3"/><line x1="258" y1="48" x2="258" y2="62" stroke="#17153B" stroke-width="6" stroke-linecap="round"/><circle cx="258" cy="72" r="3.6" fill="#17153B"/></g>';
  if (expr === 'think' || expr === 'learn') badge = '<g class="badge"><circle cx="258" cy="60" r="22" fill="#A29BFE" stroke="#17153B" stroke-width="3"/><text x="258" y="70" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="28" font-weight="900" fill="#17153B">?</text></g>';
  if (expr === 'star') badge = '<g class="badge"><text x="258" y="76" text-anchor="middle" font-size="50" fill="#FEBC2E" stroke="#17153B" stroke-width="2">★</text></g>';
  return '<svg class="ludko ' + (cls || '') + '" viewBox="40 30 270 200" width="' + (w || 160) + '" aria-hidden="true">' +
    '<path d="M76 168 Q48 176 46 214" stroke="#A29BFE" stroke-width="11" fill="none" stroke-linecap="round"/>' +
    '<path class="arm" d="M226 156 Q252 128 246 86" stroke="#A29BFE" stroke-width="11" fill="none" stroke-linecap="round"/>' +
    '<rect x="70" y="70" width="160" height="146" rx="30" fill="#A29BFE" stroke="#17153B" stroke-width="3"/><rect x="73" y="108" width="154" height="105" rx="27" fill="#FFFFFF"/><rect x="73" y="108" width="154" height="40" fill="#FFFFFF"/>' +
    '<circle cx="97" cy="89" r="6.5" fill="#FF5F57"/><circle cx="117" cy="89" r="6.5" fill="#FEBC2E"/><circle cx="137" cy="89" r="6.5" fill="#28C840"/>' +
    '<g opacity="' + cheeks + '"><ellipse cx="112" cy="174" rx="9" ry="4.5" fill="#FFB8B8"/><ellipse cx="188" cy="174" rx="9" ry="4.5" fill="#FFB8B8"/></g>' +
    '<g class="eyes"><ellipse cx="128" cy="152" rx="9.5" ry="12" fill="#17153B"/><ellipse cx="172" cy="152" rx="9.5" ry="12" fill="#17153B"/>' +
    '<g class="pupil"><circle cx="130" cy="147" r="3.4" fill="#FFFFFF"/><circle cx="174" cy="147" r="3.4" fill="#FFFFFF"/></g></g>' +
    brow + mouth + badge + '</svg>';
}
function followEyes(root) {
  if (reduce) return;
  var h = function (e) {
    $$('.ludko .pupil', root).forEach(function (p) {
      var b = p.ownerSVGElement.getBoundingClientRect(), cx0 = b.left + b.width * 0.42, cy0 = b.top + b.height * 0.6;
      var dx = e.clientX - cx0, dy = e.clientY - cy0, d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, d / 300);
      p.setAttribute('transform', 'translate(' + (dx / d * 4 * k).toFixed(1) + ' ' + (dy / d * 4.5 * k).toFixed(1) + ')');
    });
  };
  addEventListener('pointermove', h, { passive: true });
  return function () { removeEventListener('pointermove', h); };
}

/* ---------- obrázky ovocia a zeleniny ---------- */
function food(item, size) {
  var c = COLORS[item.f[1]], s = '#17153B', sw = 3, shp = {
    round: '<circle cx="50" cy="58" r="30" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 30 Q52 18 58 12" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="64" cy="20" rx="9" ry="5" fill="#28C840" stroke="' + s + '" stroke-width="2" transform="rotate(-25 64 20)"/><ellipse cx="40" cy="48" rx="6" ry="4" fill="#fff" opacity=".45"/>',
    pear: '<path d="M50 22 C40 22 38 40 40 48 C28 58 28 88 50 88 C72 88 72 58 60 48 C62 40 60 22 50 22 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 24 Q52 14 56 10" stroke="#6B4A2B" stroke-width="4" fill="none" stroke-linecap="round"/>',
    cherry: '<path d="M36 58 Q42 30 54 14 M64 60 Q60 34 54 14" stroke="#6B4A2B" stroke-width="3" fill="none"/><circle cx="36" cy="68" r="15" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><circle cx="64" cy="70" r="15" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/>',
    grape: '<path d="M50 22 Q52 12 58 8" stroke="#6B4A2B" stroke-width="4" fill="none"/>' + [[40, 34], [60, 34], [30, 52], [50, 52], [70, 52], [40, 70], [60, 70], [50, 86]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + c + '" stroke="' + s + '" stroke-width="2.5"/>'; }).join(''),
    banana: '<path d="M18 30 Q26 82 82 76 Q88 72 84 66 Q40 66 32 26 Q26 22 18 30 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>',
    straw: '<path d="M50 90 C20 72 18 42 30 34 C40 28 46 32 50 36 C54 32 60 28 70 34 C82 42 80 72 50 90 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M32 32 L50 18 L68 32 L58 30 L50 24 L42 30 Z" fill="#28C840" stroke="' + s + '" stroke-width="2"/>' + [[40, 50], [58, 48], [48, 62], [62, 64], [50, 76]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="#FFE9A8"/>'; }).join(''),
    carrot: '<path d="M50 32 L42 12 M50 32 L50 8 M50 32 L58 12" stroke="#28C840" stroke-width="5" stroke-linecap="round"/><path d="M36 32 L64 32 L52 92 Q50 96 48 92 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/><path d="M44 48 L52 48 M46 62 L54 62 M48 76 L53 76" stroke="' + s + '" stroke-width="2"/>',
    long: '<rect x="14" y="38" width="72" height="26" rx="13" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" transform="rotate(-25 50 51)"/><circle cx="40" cy="56" r="2" fill="' + s + '"/><circle cx="54" cy="48" r="2" fill="' + s + '"/><circle cx="64" cy="42" r="2" fill="' + s + '"/>',
    onion: '<path d="M50 14 C52 30 76 44 76 64 C76 82 64 90 50 90 C36 90 24 82 24 64 C24 44 48 30 50 14 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 30 Q38 60 50 88 M50 30 Q62 60 50 88" stroke="' + s + '" stroke-width="2" fill="none"/>',
    cabbage: '<circle cx="50" cy="56" r="34" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '"/><path d="M50 22 Q30 56 50 90 M50 22 Q70 56 50 90 M18 50 Q50 40 82 50" stroke="' + s + '" stroke-width="2" fill="none"/>',
    potato: '<ellipse cx="50" cy="58" rx="36" ry="25" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" transform="rotate(-10 50 58)"/>' + [[36, 54], [58, 50], [64, 66], [44, 68]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="#6B4A2B"/>'; }).join(''),
    pepper: '<path d="M28 40 Q24 88 42 90 Q50 82 58 90 Q76 88 72 40 Q50 30 28 40 Z" fill="' + c + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/><path d="M50 36 L50 18 Q50 12 58 12" stroke="#28C840" stroke-width="6" fill="none" stroke-linecap="round"/>',
    brocc: '<rect x="42" y="56" width="16" height="34" rx="5" fill="#9BD77A" stroke="' + s + '" stroke-width="3"/><circle cx="34" cy="46" r="17" fill="' + c + '" stroke="' + s + '" stroke-width="3"/><circle cx="66" cy="46" r="17" fill="' + c + '" stroke="' + s + '" stroke-width="3"/><circle cx="50" cy="32" r="19" fill="' + c + '" stroke="' + s + '" stroke-width="3"/>'
  };
  return '<svg viewBox="0 0 100 100" width="' + size + '" height="' + size + '" role="img" aria-label="' + esc(item.name) + '" style="flex:none;overflow:visible">' + shp[item.shape] + '</svg>';
}
function feats(item) {
  return '<div class="feat"><span><i class="cdot" style="background:' + COLORS[item.f[1]] + '"></i>' + CNAME[item.f[1]] + '</span>' +
    '<span>' + (item.f[0] ? '🍬 sladké' : '🧂 nie je sladké') + '</span><span>' + (item.f[2] ? '🌳 rastie na strome' : '🌱 nie na strome') + '</span></div>';
}
// AI „najbližší sused“: porovná vlastnosti s naučenými príkladmi
function guess(item, train, labels) {
  var best = -1, votes = {}, like = {};
  train.forEach(function (t, i) {
    var sc = (t.f[0] === item.f[0] ? 1 : 0) + (t.f[1] === item.f[1] ? 1 : 0) + (t.f[2] === item.f[2] ? 1 : 0);
    if (sc > best) { best = sc; votes = {}; like = {}; }
    if (sc === best) { votes[labels[i]] = (votes[labels[i]] || 0) + 1; (like[labels[i]] = like[labels[i]] || []).push(t.name); }
  });
  var o = votes['Ovocie'] || 0, z = votes['Zelenina'] || 0;
  var lab = o > z ? 'Ovocie' : (z > o ? 'Zelenina' : labels[0]);
  return { label: lab, like: (like[lab] || []).slice(0, 2) };
}

/* =====================================================================
   NASTAVENIA V HLAVIČKE
   ===================================================================== */
function applyPrefs() {
  document.documentElement.classList.toggle('big', !!prefs.big);
  $('#tBig').setAttribute('aria-pressed', prefs.big ? 'true' : 'false'); $('#tBig').textContent = prefs.big ? 'A−' : 'A+';
  $('#tSound').setAttribute('aria-pressed', prefs.sound ? 'true' : 'false'); $('#iSound').textContent = prefs.sound ? '🔊' : '🔇';
}
(function () { var n = document.getElementById('hnav'), b = document.getElementById('hburg'); function set(o) { n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.textContent = o ? '✕' : '☰'; b.setAttribute('aria-label', o ? 'Zavrieť menu' : 'Otvoriť menu'); } b.onclick = function () { set(!n.classList.contains('open')); }; n.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); }); })();
$('#tBig').onclick = function () { prefs.big = !prefs.big; store(PREFS, prefs); applyPrefs(); sfx('click'); };
$('#tSound').onclick = function () { prefs.sound = !prefs.sound; store(PREFS, prefs); applyPrefs(); sfx('pop'); };
applyPrefs();

function totalStars() { return GAMES.reduce(function (a, g) { return a + (save.stars[g.id] || 0); }, 0); }
function updStars(bump) {
  $('#starcount').textContent = totalStars() + ' / ' + GAMES.length * 3;
  if (bump) { var p = $('#starpill'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
}
function starsHtml(n) { return '<span class="stars" aria-label="' + n + ' z 3 hviezdičiek"><span class="on">' + '★★★'.slice(0, n) + '</span><span class="off">' + '★★★'.slice(0, 3 - n) + '</span></span>'; }

/* =====================================================================
   ROUTER
   ===================================================================== */
var main = $('#main'), cleanup = [], G = null, R = null, timerRaf = 0;
function clearAll() {
  cleanup.forEach(function (f) { try { f && f(); } catch (e) {} }); cleanup = [];
  if (timerRaf) { cancelAnimationFrame(timerRaf); timerRaf = 0; }
  if (R && R.iv) { clearInterval(R.iv); }
  stopSpeak(); G = null; R = null;
}
function route() {
  var id = (location.hash || '').replace('#', '');
  clearAll();
  var g = byId(id);
  if (g) { if (window.ludStat) ludStat('hra-otvorena/' + g.id); renderIntro(g); } else renderHub(['rodicia', 'dobrodruzstva', 'cesta', 'nastrahy', 'seniori'].indexOf(id) >= 0 ? id : null);
}
addEventListener('hashchange', route);
function go(id) { if ((location.hash || '').replace('#', '') === id) route(); else location.hash = id; }
function focusMain(sel) { setTimeout(function () { var el = sel && $(sel); (el || main).focus({ preventScroll: true }); }, 50); try { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { scrollTo(0, 0); } }

// delegované kliknutia
document.addEventListener('click', function (e) {
  var t = e.target.closest('[data-say]'); if (t) { e.preventDefault(); if (t.classList.contains('on')) stopSpeak(); else speak(t.getAttribute('data-say'), t); return; }
  var gb = e.target.closest('[data-go]'); if (gb) { e.preventDefault(); sfx('click'); go(gb.getAttribute('data-go')); }
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && (location.hash || '').length > 1) { go(''); return; }
  if (R && R.keys && !e.altKey && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test((e.target.tagName || ''))) R.keys(e);
});

/* =====================================================================
   ROZCESTNÍK
   ===================================================================== */
function renderHub(anchor) {
  document.title = 'Hraj sa a uč sa – Ľudsky o AI';
  var ts = totalStars(), mx = GAMES.length * 3;
  var kids = GAMES.filter(function (g) { return g.aud === 'kids'; });
  var nextKid = kids.filter(function (g) { return !(save.stars[g.id] > 0); })[0];
  var h = '';
  h += '<section class="hero"><span class="sparkle" style="left:6%;top:18%">★</span><span class="sparkle" style="left:46%;top:76%;animation-delay:-2s">✦</span><span class="sparkle" style="right:8%;top:12%;animation-delay:-4s">★</span>' +
    '<div class="wrap"><div style="flex:999 1 440px;min-width:0;display:flex;flex-direction:column;gap:1rem">' +
    '<span class="kicker">ARKÁDA ĽUDKA · BEZ REGISTRÁCIE · ZADARMO</span>' +
    '<h1>Hraj sa a uč sa,<br>ako funguje AI</h1>' +
    '<p>Krátke hry pre deti, rodičov aj starých rodičov. Zbieraj hviezdičky a odomkni všetkých ' + GAMES.length + ' odznakov.</p>' +
    '<div style="display:flex;flex-direction:column;gap:.45rem;max-width:28rem"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Tvoj postup</span><span>' + ts + ' z ' + mx + ' ★</span></div><div class="prog"><i style="width:0" data-w="' + Math.round(ts / mx * 100) + '%"></i></div></div>' +
    '<div class="chips"><a class="chip" href="#dobrodruzstva">🎲 Dobrodružstvá</a><a class="chip" href="#cesta">🧒 Pre deti</a><a class="chip" href="#nastrahy">🚨 Nástrahy AI</a><a class="chip" href="#seniori">☕ Pre seniorov</a><a class="chip" href="#rodicia" data-scroll="rodicia">👨‍👩‍👧 Pre rodičov</a></div>' +
    '</div><div class="hero-ludko bob">' + ludko(ts === mx ? 'star' : 'hi', 230) + '</div></div></section>';

  // Dobrodružstvá a súťaže
  var SCN = {
    vrchol: '<span class="rb-scene cl" aria-hidden="true"><span class="rb-sun"></span><span class="cl-mtn"></span><span class="cl-snow"></span><span class="cl-flag">🚩</span><span class="cl-l">' + ludko('happy', 56) + '</span></span>',
    chyby: '<span class="rb-scene sc-ch" aria-hidden="true"><span class="ch-frame"><span>🖐️</span><b>SOTP</b></span><span class="ch-mag">🔍</span></span>',
    pexeso: '<span class="rb-scene sc-px" aria-hidden="true"><i>🤖</i><i>🎭</i><i>🔑</i><i>✍️</i></span>',
    riskuj: '<span class="rb-scene sc-rk" aria-hidden="true">' + [100, 100, 100, 200, 200, 200, 300, 300, 300].map(function (v, i) { return '<i style="animation-delay:' + (i * 0.25) + 's">' + v + '</i>'; }).join('') + '</span>',
    pas: '<span class="rb-scene sc-pas" aria-hidden="true"><span class="sp-belt"></span><span class="sp-c">📩</span><span class="sp-c c2">🚨</span><span class="sp-c c3">✅</span></span>'
  };
  var KICK = { vrchol: 'KROK PO KROKU', chyby: 'POZORNOSŤ', pexeso: 'PAMÄŤ', riskuj: 'PRE TÍMY', pas: 'NA ČAS' };
  var CTA = { vrchol: '🧗 Lezieme!', chyby: '🔍 Hľadať', pexeso: '🃏 Hrať', riskuj: '🏆 Súťažiť', pas: '📦 Triediť' };
  h += '<section class="sec wrap" id="dobrodruzstva" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#A29BFE"></span>Dobrodružstvá a súťaže <span class="newtag">NOVÉ</span></h2>' +
    '<p class="lead">Väčšie hry, v ktorých si zopakuješ všetko o AI. Na prestávku, na víkend aj do triedy.</p><div class="advs">' +
    ['vrchol', 'chyby', 'pexeso', 'riskuj', 'pas'].map(function (id) {
      var B = byId(id), bst = save.stars[id] || 0, bbest = save.best[id] || 0;
      return '<button type="button" class="runbanner" data-go="' + id + '">' + SCN[id] +
        '<span class="rb-txt"><span class="kicker" style="color:#17153B">' + KICK[id] + ' · ' + B.age + '</span><strong>' + esc(B.title) + '</strong><span>' + esc(B.short) + '</span>' +
        '<span style="display:flex;gap:.8rem;align-items:center;flex-wrap:wrap">' + starsHtml(bst) + '<span style="font-weight:700;color:var(--mut)">' + (bbest ? 'Rekord: ' + bbest + ' b.' : 'Ešte nehrané') + '</span></span>' +
        '<span class="btn yel" style="align-self:flex-start;pointer-events:none">' + CTA[id] + '</span></span></button>';
    }).join('') + '</div></section>';

  // Ľudkova cesta
  h += '<section class="sec wrap" id="cesta" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#28C840"></span>Ľudkova cesta pre deti</h2>' +
    '<p class="lead">Štyri zastávky, ktoré spolu vysvetľujú, čo je AI. Najlepšie po poradí. A ešte lepšie s rodičom vedľa seba.</p>' +
    '<div class="path"><svg class="road" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M10 40 C 25 10, 30 80, 50 55 S 75 20, 90 55" fill="none" stroke="#17153B" stroke-width=".5" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" style="stroke-width:3px;stroke-dasharray:10 10"/></svg><ol class="stops">';
  kids.forEach(function (g, i) {
    var st = save.stars[g.id] || 0;
    h += '<li class="stop' + (nextKid === g ? ' has-here' : '') + '">' +
      (nextKid === g ? '<div class="here" aria-hidden="true">' + ludko('hi', 64, 'bob') + '<span class="say">' + (i === 0 ? 'Začni tu!' : 'Ďalej sem!') + '</span></div>' : '') +
      '<button type="button" class="stop-btn" style="--c:' + g.light + '" data-go="' + g.id + '" aria-label="' + (i + 1) + '. ' + esc(g.title) + ', ' + st + ' z 3 hviezdičiek"><span class="num">' + (i + 1) + '</span><span aria-hidden="true">' + g.emoji + '</span>' + (st === 3 ? '<span class="done" aria-hidden="true">✓</span>' : '') + '</button>' +
      '<div class="txt"><strong>' + esc(g.title) + '</strong><span class="sub">' + esc(g.short) + '</span>' + starsHtml(st) + '<span class="tag agetag">' + g.age + ' · ' + g.min + ' min</span></div></li>';
  });
  h += '</ol></div></section>';

  ['trap', 'senior'].forEach(function (a) {
    var A = AUD[a];
    h += '<section class="sec wrap" id="' + (a === 'trap' ? 'nastrahy' : 'seniori') + '" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:' + A.color + '"></span>' + A.name + '</h2><p class="lead">' + A.lead + '</p><div class="cards">';
    GAMES.filter(function (g) { return g.aud === a; }).forEach(function (g) {
      var st = save.stars[g.id] || 0, best = save.best[g.id] || 0;
      h += '<button type="button" class="gcard" style="--c:' + g.light + '" data-go="' + g.id + '"><div class="head"><span class="emo" aria-hidden="true">' + g.emoji + '</span><span class="tag">' + esc(g.age.toUpperCase()) + (g.timer ? ' · NA ČAS' : '') + '</span></div>' +
        '<div class="body"><strong>' + esc(g.title) + '</strong><span class="desc">' + esc(g.short) + '</span><div class="row">' + starsHtml(st) + '<span class="best">' + (best ? 'Rekord: ' + best + ' b.' : 'Ešte nehrané') + '</span></div>' +
        '<span class="cta">' + (st ? (st === 3 ? 'Hrať znova' : 'Získaj viac hviezd') : 'Hrať') + ' →</span></div></button>';
    });
    h += '</div>' + (a === 'senior' ? '<p class="note" style="margin-top:1.2rem"><a href="tahak-seniori.html" style="font-weight:700">🖨️ Ťahák proti podvodom na vytlačenie →</a> Jedna strana A4 s veľkým písmom.</p>' : '') + '</section>';
  });

  // odznaky
  h += '<section class="sec wrap"><div class="panel"><h2 style="font-size:1.4rem;margin-bottom:1rem">Tvoje odznaky</h2><div class="badges">';
  GAMES.forEach(function (g) {
    var got = (save.stars[g.id] || 0) === 3;
    h += '<div class="bdg' + (got ? '' : ' off') + '"><span class="ico' + (got ? ' glow' : '') + '" style="background:' + (got ? g.light : '') + '" aria-hidden="true">' + g.badgeIco + '</span><span class="t"><b>' + esc(g.badge) + '</b><span>' + (got ? 'Odomknutý!' : 'Získaj 3 ★ v hre ' + esc(g.title)) + '</span></span></div>';
  });
  h += '</div></div></section>';

  // pre rodičov
  h += '<section class="sec wrap" id="rodicia" style="scroll-margin-top:5rem"><h2><span class="sq" style="background:#FEBC2E"></span>Pre rodičov</h2>' +
    '<p class="lead">Hry sú krátke (2–3 minúty) a fungujú najlepšie, keď ich hráte spolu. Každá končí jednou otázkou na rozhovor.</p>' +
    '<div class="parents">' +
    '<div class="tip"><span class="n">🧒</span><span><b>Pre menšie deti</b> čítajte otázky a vysvetlenia nahlas vy. Spoločné čítanie je zároveň najlepší začiatok rozhovoru.</span></div>' +
    '<div class="tip"><span class="n">🗺️</span><span><b>Začnite Ľudkovou cestou.</b> Dieťa najprv pochopí, že AI sa učí z príkladov a háda slová. Potom ľahšie pochopí, prečo sa mýli.</span></div>' +
    '<div class="tip"><span class="n">💬</span><span><b>Po každej hre</b> položte dieťaťu otázku z rámčeka „Porozprávajte sa“. Práve tam vzniká to najdôležitejšie učenie.</span></div>' +
    '<div class="tip"><span class="n">👨‍👩‍👧</span><span><b>Ako o AI hovoriť doma?</b> Rady podľa veku a rodinnú dohodu na vytlačenie nájdete na stránke <a href="rodicia.html">Pre rodičov</a>.</span></div>' +
    '<div class="tip"><span class="n">🏫</span><span><b>Ste učiteľ?</b> Hotové hodiny podľa veku žiakov nájdete na stránke <a href="skoly.html">Pre školy</a>.</span></div>' +
    '<div class="tip"><span class="n">🔒</span><span><b>Nič sa neodosiela.</b> Žiadna registrácia, reklamy v hrách ani zber údajov. Hviezdičky sa ukladajú len v tomto prehliadači.</span></div>' +
    '</div><p class="note" style="margin-top:1rem">Ukážkové texty, správy a čísla v hrách sú vytvorené pre tieto hry. Fakty o podvodoch uvádzame so zdrojom. Našli ste chybu? Pozrite si stránku <a href="opravy.html">Opravy</a> alebo nám napíšte na Instagrame.</p></section>';

  main.innerHTML = h;
  requestAnimationFrame(function () { var p = $('.prog i'); if (p) p.style.width = p.getAttribute('data-w'); });
  cleanup.push(followEyes(main));
  updStars();
  if (anchor) setTimeout(function () { var el = document.getElementById(anchor); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }, 60);
  else { try { scrollTo(0, 0); } catch (e) {} }
  $$('.chip', main).forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); var el = document.querySelector(a.getAttribute('href')); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
  });
}

