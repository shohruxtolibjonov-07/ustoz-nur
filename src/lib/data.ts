export type Course = {
  slug: string;
  title: string;
  subject: "Aniq fanlar" | "Tillar" | "IT" | "Boshqa";
  icon: string;
  duration: string;
  groupSize: string;
  short: string;
  outcome: string;
  program: string[];
};

export type Teacher = {
  slug: string;
  name: string;
  initials: string;
  subject: string;
  experience: string;
  bio: string;
  certificates: string[];
};

export type Result = {
  id: string;
  name: string;
  initials: string;
  score: string;
  note: string;
  story?: string;
};

export type Review = {
  id: string;
  name: string;
  initials: string;
  text: string;
  rating: number;
};

export type Article = {
  slug: string;
  title: string;
  category: "Aniq fanlar" | "Tillar" | "Motivatsiya" | "Ota-onalarga";
  excerpt: string;
  date: string;
  author: string;
  body: string[];
};

export const courses: Course[] = [
  {
    slug: "matematika",
    title: "Matematika",
    subject: "Aniq fanlar",
    icon: "📐",
    duration: "6 oy",
    groupSize: "8-12 o'quvchi",
    short: "Asoslardan murakkab masalalargacha — qadam-baqadam mustahkam poydevor.",
    outcome: "Milliy sertifikat va oliygohga kirish darajasidagi tayyorgarlik.",
    program: [
      "Algebra va arifmetika asoslari",
      "Funksiyalar, tenglama va tengsizliklar",
      "Geometriya va trigonometriya",
      "Test va imtihon strategiyalari",
    ],
  },
  {
    slug: "ingliz-tili",
    title: "Ingliz tili (IELTS)",
    subject: "Tillar",
    icon: "🌐",
    duration: "8 oy",
    groupSize: "6-10 o'quvchi",
    short: "Noldan IELTS 7.0+ gacha. Speaking va Writing'ga alohida e'tibor.",
    outcome: "IELTS 6.5-7.5 oralig'ida natija va erkin muloqot ko'nikmasi.",
    program: [
      "Grammatika va lug'at boyligi",
      "Listening va Reading texnikalari",
      "Writing Task 1 & 2",
      "Speaking amaliyoti va mock-testlar",
    ],
  },
  {
    slug: "kimyo",
    title: "Kimyo",
    subject: "Aniq fanlar",
    icon: "⚗️",
    duration: "6 oy",
    groupSize: "8-12 o'quvchi",
    short: "Nazariya va amaliyot uyg'unligida kimyoni chuqur o'rganish.",
    outcome: "Milliy sertifikat imtihonida yuqori ball.",
    program: [
      "Umumiy va anorganik kimyo",
      "Organik kimyo",
      "Masalalar yechish metodikasi",
      "Imtihon formatidagi testlar",
    ],
  },
  {
    slug: "dasturlash",
    title: "Dasturlash asoslari",
    subject: "IT",
    icon: "💻",
    duration: "5 oy",
    groupSize: "10-14 o'quvchi",
    short: "Mantiqiy fikrlash va birinchi real loyihalar bilan IT'ga kirish.",
    outcome: "O'z portfolio loyihasi va kasbiy yo'nalish tushunchasi.",
    program: [
      "Algoritmlar va mantiq",
      "Web asoslari (HTML, CSS, JS)",
      "Versiyalar nazorati (Git)",
      "Yakuniy loyiha",
    ],
  },
  {
    slug: "fizika",
    title: "Fizika",
    subject: "Aniq fanlar",
    icon: "🧲",
    duration: "6 oy",
    groupSize: "8-12 o'quvchi",
    short: "Tabiat qonunlarini tushunarli misollar orqali o'rganamiz.",
    outcome: "Imtihon va oliygohga kirish darajasidagi bilim.",
    program: [
      "Mexanika",
      "Elektr va magnetizm",
      "Optika va termodinamika",
      "Masala yechish amaliyoti",
    ],
  },
  {
    slug: "rus-tili",
    title: "Rus tili",
    subject: "Tillar",
    icon: "🗣️",
    duration: "6 oy",
    groupSize: "8-12 o'quvchi",
    short: "Erkin so'zlashuv va grammatikani amaliy mashqlar bilan.",
    outcome: "Kundalik va akademik muloqot darajasidagi til bilimi.",
    program: [
      "Grammatika asoslari",
      "Lug'at va so'zlashuv",
      "Matn bilan ishlash",
      "Suhbat amaliyoti",
    ],
  },
];

export const teachers: Teacher[] = [
  {
    slug: "aziz-karimov",
    name: "Aziz Karimov",
    initials: "AK",
    subject: "Matematika",
    experience: "8 yil tajriba",
    bio: "Yuzlab o'quvchini oliygohga tayyorlagan, masalalarni sodda tushuntirishni yaxshi ko'radigan ustoz.",
    certificates: ["Milliy sertifikat (oliy daraja)", "Respublika fan olimpiadasi mentori"],
  },
  {
    slug: "dilnoza-saidova",
    name: "Dilnoza Saidova",
    initials: "DS",
    subject: "Ingliz tili",
    experience: "IELTS 8.0",
    bio: "Speaking va Writing bo'yicha mutaxassis. O'quvchilari o'rtacha 7.0+ natija oladi.",
    certificates: ["IELTS 8.0", "CELTA sertifikati"],
  },
  {
    slug: "jasur-rahimov",
    name: "Jasur Rahimov",
    initials: "JR",
    subject: "Kimyo",
    experience: "10 yil tajriba",
    bio: "Murakkab reaksiyalarni hayotiy misollar bilan tushuntiruvchi tajribali ustoz.",
    certificates: ["Milliy sertifikat (oliy daraja)"],
  },
  {
    slug: "madina-toraeva",
    name: "Madina To'raeva",
    initials: "MT",
    subject: "Dasturlash",
    experience: "Senior dasturchi",
    bio: "Amaliyotchi muhandis. O'quvchilarni real loyihalar orqali o'qitadi.",
    certificates: ["5 yillik sanoat tajribasi"],
  },
];

export const results: Result[] = [
  { id: "r1", name: "Sardor B.", initials: "SB", score: "Kimyo — 100%", note: "Milliy sertifikat" },
  { id: "r2", name: "Nilufar X.", initials: "NX", score: "IELTS 7.5", note: "Grant asosida talaba" },
  { id: "r3", name: "Bobur A.", initials: "BA", score: "Matematika — 96%", note: "Prezident maktabi" },
  { id: "r4", name: "Zarina M.", initials: "ZM", score: "Grant g'olibi", note: "6 oyda noldan", story: "Zarina darslarni noldan boshlab, 6 oy ichida grant asosida talaba bo'ldi." },
  { id: "r5", name: "Diyor T.", initials: "DT", score: "Fizika — 92%", note: "Texnika oliygohi" },
  { id: "r6", name: "Malika R.", initials: "MR", score: "IELTS 7.0", note: "Xorijiy universitet" },
];

export const reviews: Review[] = [
  { id: "v1", name: "Feruza opa", initials: "F", rating: 5, text: "Farzandim 6 oyda matematikadan ancha o'sdi. Ustozlar e'tibori juda yuqori." },
  { id: "v2", name: "Nilufar", initials: "N", rating: 5, text: "IELTS 7.5 oldim, ustozim qadam-baqadam yo'naltirdi. Tavsiya qilaman!" },
  { id: "v3", name: "Akmal aka", initials: "A", rating: 5, text: "Bepul dars orqali sinab ko'rdik va darrov yozildik. Sharoit zo'r." },
];

export const articles: Article[] = [
  {
    slug: "imtihonga-qanday-tayyorlanish",
    title: "Imtihonga samarali tayyorlanishning 5 qoidasi",
    category: "Motivatsiya",
    excerpt: "Vaqtni to'g'ri taqsimlash va takrorlash texnikalari haqida amaliy maslahatlar.",
    date: "2026-05-20",
    author: "Aziz Karimov",
    body: [
      "Imtihonga tayyorgarlik — bu sprint emas, marafon. Eng muhimi, muntazam va rejali ishlash.",
      "1. Har kuni belgilangan vaqt ajrating. 2. Takrorlashni unutmang. 3. Test yechib, xatolaringizni tahlil qiling. 4. Yetarlicha dam oling. 5. Maqsadingizni yozib qo'ying.",
    ],
  },
  {
    slug: "ielts-speaking-maslahatlari",
    title: "IELTS Speaking'da yuqori ball olish sirlari",
    category: "Tillar",
    excerpt: "Speaking bo'limida ko'p uchraydigan xatolar va ularni qanday tuzatish kerak.",
    date: "2026-05-12",
    author: "Dilnoza Saidova",
    body: [
      "Speaking bo'limida ravonlik (fluency) va talaffuz katta ahamiyatga ega.",
      "Har kuni 10 daqiqa ovoz chiqarib gapirish amaliyoti natijani sezilarli oshiradi.",
    ],
  },
  {
    slug: "ota-onalar-uchun-tavsiyalar",
    title: "Farzandingizni o'qishga qanday rag'batlantirish kerak?",
    category: "Ota-onalarga",
    excerpt: "Bolaning motivatsiyasini oshirish bo'yicha psixologik va amaliy yondashuvlar.",
    date: "2026-04-30",
    author: "Madina To'raeva",
    body: [
      "Bolani majburlash emas, qiziqtirish samaraliroq. Kichik yutuqlarni nishonlang.",
      "Farzandingiz bilan maqsadlar haqida suhbatlashing va ularni qo'llab-quvvatlang.",
    ],
  },
];

export const subjects = ["Barchasi", "Aniq fanlar", "Tillar", "IT", "Boshqa"] as const;
export const articleCategories = ["Barchasi", "Aniq fanlar", "Tillar", "Motivatsiya", "Ota-onalarga"] as const;
