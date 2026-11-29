import qovurma from "@/assets/r-qovurma.jpg";
import makaron from "@/assets/r-makaron.jpg";
import pyure from "@/assets/r-pyure.jpg";
import omlet from "@/assets/r-omlet.jpg";
import zapekanka from "@/assets/r-zapekanka.jpg";
import shorva from "@/assets/r-shorva.jpg";
import lavash from "@/assets/r-lavash.jpg";
import dimlama from "@/assets/r-dimlama.jpg";
import palov from "@/assets/r-palov.jpg";
import quymoq from "@/assets/r-quymoq.jpg";
import type { Recipe } from "./types";

const base = { source: "local" as const, cuisine: "O'zbek" };

export const LOCAL_RECIPES: Recipe[] = [
  {
    ...base, id: "l-qovurma", title: "Tuxum va kartoshkali qovurma", image: qovurma, time: 20, easy: true, category: "Nonushta",
    ingredients: [
      { name: "Kartoshka", measure: "4 dona", key: "Kartoshka" },
      { name: "Tuxum", measure: "3 dona", key: "Tuxum" },
      { name: "Piyoz", measure: "1 dona", key: "Piyoz" },
      { name: "Yog'", measure: "3 osh qoshiq", key: "Yog'" },
      { name: "Tuz, murch", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Kartoshkani tozalab, ingichka somoncha shaklida to'g'rang." },
      { text: "Tovada yog'ni qizdirib, kartoshkani o'rtacha olovda qovuring.", minutes: 10 },
      { text: "Piyozni yarim halqa qilib to'g'rab, kartoshkaga qo'shing va qovuring.", minutes: 3 },
      { text: "Tuxumlarni tuz bilan chayqab, kartoshka ustiga quying va aralashtirib pishiring.", minutes: 3 },
      { text: "Murch sepib, issiq holda non va salat bilan torting." },
    ],
  },
  {
    ...base, id: "l-makaron", title: "Tez tayyor bo'ladigan tovuqli makaron", image: makaron, time: 25, easy: true, category: "Asosiy taom",
    ingredients: [
      { name: "Makaron", measure: "300 g", key: "Makaron" },
      { name: "Tovuq go'shti", measure: "300 g", key: "Tovuq go'shti" },
      { name: "Sut", measure: "1 stakan", key: "Sut" },
      { name: "Pishloq", measure: "50 g", key: "Pishloq" },
      { name: "Sarimsoq", measure: "2 bo'lak", key: "Sarimsoq" },
      { name: "Yog'", measure: "2 osh qoshiq", key: "Yog'" },
      { name: "Tuz, murch", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Makaronni tuzli qaynoq suvga solib, qadoqdagi vaqtga ko'ra qaynating.", minutes: 10 },
      { text: "Tovuq go'shtini mayda bo'laklarga to'g'rab, yog'da oltin rangga kirguncha qovuring.", minutes: 7 },
      { text: "Maydalangan sarimsoqni qo'shib, 1 daqiqa aralashtiring." },
      { text: "Sutni quyib, qaynab chiqqach qirg'ichdan o'tkazilgan pishloqni qo'shing.", minutes: 3 },
      { text: "Suzib olingan makaronni sousga qo'shib aralashtiring va ko'katlar bilan torting." },
    ],
  },
  {
    ...base, id: "l-pyure", title: "Kartoshka pyuresi", image: pyure, time: 25, easy: true, category: "Garnir",
    ingredients: [
      { name: "Kartoshka", measure: "6 dona", key: "Kartoshka" },
      { name: "Sut", measure: "150 ml", key: "Sut" },
      { name: "Saryog'", measure: "40 g", key: "Saryog'" },
      { name: "Ko'katlar (shivit)", measure: "bir dasta", key: "Ko'katlar" },
      { name: "Tuz", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Kartoshkani tozalab, katta bo'laklarga bo'ling va tuzli suvda yumshaguncha qaynating.", minutes: 20 },
      { text: "Suvini to'kib, kartoshkani ezg'ich bilan ezing." },
      { text: "Iliq sut va saryog'ni qo'shib, bir xil massa bo'lguncha yaxshilab aralashtiring." },
      { text: "Ustiga shivit sepib, go'shtli taom yoki salat bilan torting." },
    ],
  },
  {
    ...base, id: "l-omlet", title: "Sabzavotli omlet", image: omlet, time: 15, easy: true, category: "Nonushta",
    ingredients: [
      { name: "Tuxum", measure: "4 dona", key: "Tuxum" },
      { name: "Sut", measure: "50 ml", key: "Sut" },
      { name: "Pomidor", measure: "1 dona", key: "Pomidor" },
      { name: "Bulg'or qalampiri", measure: "1 dona", key: "Bulg'or qalampiri" },
      { name: "Ko'katlar", measure: "bir siqim", key: "Ko'katlar" },
      { name: "Yog'", measure: "1 osh qoshiq", key: "Yog'" },
      { name: "Tuz", measure: "chimdim" },
    ],
    steps: [
      { text: "Pomidor va bulg'or qalampirini kubik shaklida to'g'rang." },
      { text: "Tovada yog'ni qizdirib, qalampirni yumshaguncha qovuring.", minutes: 3 },
      { text: "Tuxum, sut va tuzni chayqab, sabzavotlar ustiga quying. Pomidor va ko'katlarni joylang." },
      { text: "Qopqog'ini yopib, past olovda pishiring.", minutes: 5 },
    ],
  },
  {
    ...base, id: "l-zapekanka", title: "Qiyma va kartoshkali zapekanka", image: zapekanka, time: 60, easy: false, category: "Asosiy taom",
    ingredients: [
      { name: "Kartoshka", measure: "6 dona", key: "Kartoshka" },
      { name: "Qiyma", measure: "400 g", key: "Qiyma" },
      { name: "Piyoz", measure: "2 dona", key: "Piyoz" },
      { name: "Pishloq", measure: "100 g", key: "Pishloq" },
      { name: "Tuxum", measure: "2 dona", key: "Tuxum" },
      { name: "Sut", measure: "100 ml", key: "Sut" },
      { name: "Yog'", measure: "2 osh qoshiq", key: "Yog'" },
      { name: "Tuz, murch, ziravorlar", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Piyozni mayda to'g'rab, qiyma bilan birga yog'da qovuring va ziravor qo'shing.", minutes: 10 },
      { text: "Kartoshkani yupqa doira shaklida to'g'rang." },
      { text: "Yog'langan qolipga kartoshka, qiyma va yana kartoshka qatlamlarini tering." },
      { text: "Tuxum va sutni chayqab, ustidan quying va pishloq seping." },
      { text: "180°C da qizdirilgan duxovkada pishiring.", minutes: 40 },
    ],
  },
  {
    ...base, id: "l-shorva", title: "Tovuq sho'rva", image: shorva, time: 50, easy: true, category: "Suyuq taom",
    ingredients: [
      { name: "Tovuq go'shti", measure: "500 g", key: "Tovuq go'shti" },
      { name: "Kartoshka", measure: "3 dona", key: "Kartoshka" },
      { name: "Sabzi", measure: "2 dona", key: "Sabzi" },
      { name: "Piyoz", measure: "1 dona", key: "Piyoz" },
      { name: "Ko'katlar", measure: "bir dasta", key: "Ko'katlar" },
      { name: "Suv", measure: "2 litr" },
      { name: "Tuz, zira", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Tovuqni yuvib, sovuq suvga solib qaynating, ko'pigini oling.", minutes: 25 },
      { text: "Sabzi va piyozni yirik to'g'rab, qozonga qo'shing.", minutes: 10 },
      { text: "Kartoshkani bo'laklab qo'shing va tuz soling.", minutes: 15 },
      { text: "Olovdan olishdan oldin ko'katlarni qo'shing, non bilan torting." },
    ],
  },
  {
    ...base, id: "l-lavash", title: "Pishloqli lavash (sendvich)", image: lavash, time: 15, easy: true, category: "Gazak",
    ingredients: [
      { name: "Lavash", measure: "2 dona" },
      { name: "Pishloq", measure: "100 g", key: "Pishloq" },
      { name: "Kolbasa yoki tovuq go'shti", measure: "100 g", key: "Kolbasa" },
      { name: "Pomidor", measure: "1 dona", key: "Pomidor" },
      { name: "Ko'katlar", measure: "bir siqim", key: "Ko'katlar" },
      { name: "Qatiq yoki mayonez", measure: "2 osh qoshiq", key: "Qatiq/Kefir" },
    ],
    steps: [
      { text: "Lavashni yoyib, qatiq yoki mayonez surting." },
      { text: "Kolbasa, pomidor, ko'katlar va qirg'ichdan o'tgan pishloqni joylang." },
      { text: "Lavashni konvert shaklida o'rang." },
      { text: "Quruq tovada har ikki tomonini pishloq eriguncha qizarting.", minutes: 4 },
    ],
  },
  {
    ...base, id: "l-dimlama", title: "Karamli dimlama", image: dimlama, time: 90, easy: false, category: "Asosiy taom",
    ingredients: [
      { name: "Mol go'shti", measure: "500 g", key: "Mol go'shti" },
      { name: "Karam", measure: "yarim bosh", key: "Karam" },
      { name: "Kartoshka", measure: "5 dona", key: "Kartoshka" },
      { name: "Sabzi", measure: "2 dona", key: "Sabzi" },
      { name: "Piyoz", measure: "2 dona", key: "Piyoz" },
      { name: "Pomidor", measure: "2 dona", key: "Pomidor" },
      { name: "Bulg'or qalampiri", measure: "1 dona", key: "Bulg'or qalampiri" },
      { name: "Yog'", measure: "3 osh qoshiq", key: "Yog'" },
      { name: "Tuz, zira", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Qozon tubiga yog' quyib, bo'laklangan go'shtni tering va tuz, zira seping." },
      { text: "Ustiga piyoz, sabzi, pomidor va qalampirni qatlam-qatlam joylang." },
      { text: "Kartoshkani butunligicha yoki yirik bo'lib qo'ying, eng ustiga karam barglarini yoping." },
      { text: "Qopqog'ini zich yopib, past olovda dimlang. Suv qo'shmang!", minutes: 75 },
      { text: "Taomni katta lagan ustiga ag'darib, ko'katlar bilan torting." },
    ],
  },
  {
    ...base, id: "l-palov", title: "Guruchli tez palov", image: palov, time: 60, easy: false, category: "Asosiy taom",
    ingredients: [
      { name: "Guruch", measure: "2 stakan", key: "Guruch" },
      { name: "Mol go'shti", measure: "400 g", key: "Mol go'shti" },
      { name: "Sabzi", measure: "500 g", key: "Sabzi" },
      { name: "Piyoz", measure: "1 dona", key: "Piyoz" },
      { name: "Sarimsoq", measure: "1 bosh", key: "Sarimsoq" },
      { name: "Yog'", measure: "100 ml", key: "Yog'" },
      { name: "Zira, tuz", measure: "ta'bga ko'ra" },
    ],
    steps: [
      { text: "Guruchni yuvib, iliq tuzli suvda ivitib qo'ying.", minutes: 20 },
      { text: "Qozonda yog'ni qizdirib, go'shtni qovuring, so'ng piyozni qo'shing.", minutes: 8 },
      { text: "Somoncha to'g'ralgan sabzini qo'shib, yumshaguncha qovuring.", minutes: 7 },
      { text: "Suv quyib, zira va tuz qo'shing, zirvakni qaynating.", minutes: 10 },
      { text: "Guruchni tekis yoying, suv guruchdan 1 sm yuqori bo'lsin. Sarimsoqni o'rtaga botiring." },
      { text: "Suv singgach, guruchni tepa qilib yig'ing, qopqoqni yopib dimlang.", minutes: 20 },
    ],
  },
  {
    ...base, id: "l-quymoq", title: "Tvorogli quymoq", image: quymoq, time: 20, easy: true, category: "Nonushta",
    ingredients: [
      { name: "Tvorog", measure: "400 g", key: "Tvorog" },
      { name: "Tuxum", measure: "1 dona", key: "Tuxum" },
      { name: "Un", measure: "3 osh qoshiq", key: "Un" },
      { name: "Shakar", measure: "2 osh qoshiq" },
      { name: "Yog'", measure: "qovurish uchun", key: "Yog'" },
      { name: "Qatiq yoki qaymoq", measure: "tortish uchun", key: "Qatiq/Kefir" },
    ],
    steps: [
      { text: "Tvorog, tuxum va shakarni yaxshilab aralashtiring." },
      { text: "Unni qo'shib, qo'lga yopishmaydigan xamir qiling." },
      { text: "Kichik yumaloq quymoqlar yasab, unga belang." },
      { text: "Yog'da har tomonini oltin rangga kirguncha qovuring.", minutes: 6 },
      { text: "Qatiq yoki qaymoq va mevalar bilan torting." },
    ],
  },
];

export function findLocal(id: string) {
  return LOCAL_RECIPES.find((r) => r.id === id);
}

export function missingFor(recipe: Recipe, fridge: string[]) {
  const keys = [...new Set(recipe.ingredients.map((i) => i.key).filter((k): k is string => !!k))];
  return keys.filter((k) => !fridge.includes(k));
}
