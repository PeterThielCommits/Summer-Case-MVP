// Demo data: every nominee, project, photo and number here is synthetic.
export type Lang = "ru" | "en";
export type Text = Record<Lang, string>;
export type Category = "community" | "student" | "female" | "ai" | "impact";

export type Nominee = {
  id: string;
  name: Text;
  role: Text;
  company: string;
  tagline: Text;
  description: Text;
  category: Category;
  city: Text;
  founded: number;
  stage: string;
  votes: number; // votes at page load
  pace: number; // modeled votes per hour until close, drives the projection
  heat: number; // relative odds of winning a simulated live vote
  photo: string;
};

// The nominations from the Founders League Awards 2026 poster; People's Choice is voted across all of them.
export const CATEGORIES: Category[] = ["community", "student", "female", "ai", "impact"];

export const EVENT = {
  date: Date.UTC(2026, 11, 20, 13, 0, 0), // 20 Dec 2026, 18:00 Almaty (UTC+5): People's Choice closes at the gala
  prizePool: 13_700_000,
};

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&h=800&q=70&crop=faces`;
const T = (ru: string, en: string): Text => ({ ru, en });

export const NOMINEES: Nominee[] = [
  {
    id: "aruzhan-seitkali", name: T("Аружан Сейткали", "Aruzhan Seitkali"), role: T("Сооснователь и CEO", "Co-founder & CEO"), company: "Qazyna Grid",
    tagline: T("Солнечные микросети для аулов без стабильного света", "Solar micro-grids for villages without reliable power"),
    description: T("Qazyna Grid ставит контейнерные солнечные станции с накопителями в сёлах Жамбылской области. 37 школ и амбулаторий работают без отключений даже зимой.", "Qazyna Grid installs containerised solar stations with storage in villages of the Zhambyl region. Thirty-seven schools and clinics now run through winter without outages."),
    category: "impact", city: T("Тараз", "Taraz"), founded: 2023, stage: "Seed",
    votes: 18432, pace: 212, heat: 1.35, photo: u("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "timur-akhmetov", name: T("Тимур Ахметов", "Timur Akhmetov"), role: T("Основатель", "Founder"), company: "Saqtau AI",
    tagline: T("ИИ, который читает договоры на казахском и русском", "AI that reads contracts in Kazakh and Russian"),
    description: T("Saqtau AI находит рискованные пункты в договорах за 40 секунд и объясняет их простым языком. Им пользуются 180 малых бизнесов Астаны.", "Saqtau AI flags risky clauses in contracts in 40 seconds and explains them in plain language. 180 small businesses in Astana use it daily."),
    category: "ai", city: T("Астана", "Astana"), founded: 2024, stage: "Pre-seed",
    votes: 16120, pace: 168, heat: 1.0, photo: u("photo-1506794778202-cad84cf45f1d"),
  },
  {
    id: "dana-kim", name: T("Дана Ким", "Dana Kim"), role: T("Сооснователь и CTO", "Co-founder & CTO"), company: "Medlink.kz",
    tagline: T("Запись к врачу в районных поликлиниках через WhatsApp", "Booking district clinic appointments through WhatsApp"),
    description: T("Medlink.kz связал 52 поликлиники с одним чат-ботом. Очереди у регистратуры сократились вдвое, а пожилые пациенты записываются голосовым сообщением.", "Medlink.kz connects 52 clinics to a single chat bot. Queues at reception halved, and elderly patients book with a voice message."),
    category: "female", city: T("Алматы", "Almaty"), founded: 2022, stage: "Series A",
    votes: 17288, pace: 230, heat: 1.4, photo: u("photo-1573496359142-b8d87734a5a2"),
  },
  {
    id: "nurlan-abenov", name: T("Нурлан Абенов", "Nurlan Abenov"), role: T("Основатель и CEO", "Founder & CEO"), company: "Egis Agro",
    tagline: T("Прогноз урожая для фермеров по спутнику и SMS", "Harvest forecasts for farmers from satellite and SMS"),
    description: T("Egis Agro объединяет спутниковые снимки с отчётами фермеров по SMS и подсказывает лучшую неделю для продажи зерна. Подписка дешевле мешка удобрений.", "Egis Agro combines satellite passes with farmers' SMS reports to suggest the best week to sell grain. A season costs less than a bag of fertiliser."),
    category: "ai", city: T("Костанай", "Kostanay"), founded: 2023, stage: "Seed",
    votes: 12904, pace: 140, heat: 0.95, photo: u("photo-1500648767791-00dcc994a43e"),
  },
  {
    id: "aigerim-bekova", name: T("Айгерим Бекова", "Aigerim Bekova"), role: T("Основательница", "Founder"), company: "Oqu Club",
    tagline: T("Бесплатные стартап-клубы в 40 колледжах страны", "Free startup clubs in 40 colleges across the country"),
    description: T("Oqu Club запускает еженедельные клубы предпринимательства для студентов колледжей вне Алматы и Астаны. 2 300 участников, 61 запущенный проект.", "Oqu Club runs weekly founder clubs for college students outside Almaty and Astana. 2,300 members and 61 launched projects so far."),
    category: "community", city: T("Шымкент", "Shymkent"), founded: 2024, stage: "Grant",
    votes: 9876, pace: 120, heat: 0.9, photo: u("photo-1534528741775-53994a69daeb"),
  },
  {
    id: "arman-zhaksybekov", name: T("Арман Жаксыбеков", "Arman Zhaksybekov"), role: T("Основатель и CEO", "Founder & CEO"), company: "Tenge Flow",
    tagline: T("Зарплаты удалённым командам по всей Центральной Азии", "Payroll for remote teams across Central Asia"),
    description: T("Tenge Flow выплачивает зарплаты в тенге, сумах и сомах в день начисления и сам сдаёт отчёты в каждой стране.", "Tenge Flow pays salaries in tenge, som and sum on payday and files the paperwork in each country automatically."),
    category: "ai", city: T("Алматы", "Almaty"), founded: 2022, stage: "Series A",
    votes: 14560, pace: 175, heat: 1.1, photo: u("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "madina-yusupova", name: T("Мадина Юсупова", "Madina Yusupova"), role: T("Сооснователь и CEO", "Co-founder & CEO"), company: "Kerege",
    tagline: T("Модульные дома из переработанного пластика", "Modular homes from recycled plastic"),
    description: T("Kerege прессует бытовой пластик в стеновые панели. Первый посёлок из 12 домов для молодых семей построен под Актобе за 40 дней.", "Kerege presses household plastic into wall panels. Its first village of twelve homes for young families went up near Aktobe in forty days."),
    category: "female", city: T("Актобе", "Aktobe"), founded: 2023, stage: "Seed",
    votes: 11230, pace: 110, heat: 0.8, photo: u("photo-1438761681033-6461ffad8d80"),
  },
  {
    id: "daniyar-omarov", name: T("Данияр Омаров", "Daniyar Omarov"), role: T("Основатель", "Founder"), company: "Bilim Bot",
    tagline: T("Подготовка к ЕНТ с ИИ-репетитором", "UNT exam prep with an AI tutor"),
    description: T("Bilim Bot подбирает задания под слабые темы ученика и объясняет решения на казахском. Средний балл пользователей вырос на 18 пунктов.", "Bilim Bot picks exercises for each student's weak topics and explains solutions in Kazakh. Users' average score rose by 18 points."),
    category: "student", city: T("Караганда", "Karaganda"), founded: 2025, stage: "Pre-seed",
    votes: 13410, pace: 150, heat: 1.0, photo: u("photo-1472099645785-5658abf4ff4e"),
  },
  {
    id: "saule-nurpeisova", name: T("Сауле Нурпеисова", "Saule Nurpeisova"), role: T("Сооснователь", "Co-founder"), company: "Tabys Kids",
    tagline: T("Финансовая грамотность для подростков в игре", "Financial literacy for teenagers, as a game"),
    description: T("В Tabys Kids подростки ведут виртуальный бизнес и учатся считать деньги. Программа идёт в 90 школах Алматинской области.", "Teenagers run a virtual business in Tabys Kids and learn to manage money. The programme runs in 90 schools of the Almaty region."),
    category: "female", city: T("Конаев", "Konaev"), founded: 2024, stage: "Seed",
    votes: 10388, pace: 132, heat: 0.95, photo: u("photo-1580489944761-15a19d654956"),
  },
  {
    id: "alikhan-serikbayev", name: T("Алихан Серикбаев", "Alikhan Serikbayev"), role: T("Основатель и CEO", "Founder & CEO"), company: "Hub Ozen",
    tagline: T("Коворкинг и акселератор для молодёжи Туркестана", "A co-working space and accelerator for Turkestan's youth"),
    description: T("Hub Ozen собрал сообщество из 1 400 молодых предпринимателей, проводит питч-дни каждый месяц и связывает команды с менторами из Астаны.", "Hub Ozen gathered a community of 1,400 young founders, hosts a pitch day every month and connects teams with mentors from Astana."),
    category: "community", city: T("Туркестан", "Turkestan"), founded: 2023, stage: "Grant",
    votes: 15302, pace: 205, heat: 1.25, photo: u("photo-1519085360753-af0119f7cbe7"),
  },
  {
    id: "kamila-tulegenova", name: T("Камила Тулегенова", "Kamila Tulegenova"), role: T("Студентка, основательница", "Student founder"), company: "Qolda",
    tagline: T("Маркетплейс ремесленников из регионов", "A marketplace for regional craftspeople"),
    description: T("Qolda помогает мастерам из сёл продавать войлок, керамику и украшения по всей стране с доставкой за три дня.", "Qolda helps village artisans sell felt, ceramics and jewellery nationwide with three-day delivery."),
    category: "student", city: T("Усть-Каменогорск", "Oskemen"), founded: 2025, stage: "Pre-seed",
    votes: 8740, pace: 96, heat: 0.75, photo: u("photo-1531123897727-8f129e1688ce"),
  },
  {
    id: "yerlan-mukhamedzhan", name: T("Ерлан Мухамеджан", "Yerlan Mukhamedzhan"), role: T("Студент, основатель", "Student founder"), company: "Taza Su",
    tagline: T("Датчики качества воды за 30 долларов", "Water-quality sensors for 30 dollars"),
    description: T("Taza Su собрал дешёвый датчик, который передаёт данные о качестве воды из колодцев в общий онлайн-атлас. Установлено 300 устройств.", "Taza Su built a low-cost sensor that reports well-water quality to a shared online atlas. Three hundred devices are installed."),
    category: "impact", city: T("Павлодар", "Pavlodar"), founded: 2025, stage: "Grant",
    votes: 12077, pace: 126, heat: 0.85, photo: u("photo-1539571696357-5a69c17a67c6"),
  },
];

// Cities the simulated live feed attributes incoming votes to.
export const FEED_CITIES: Text[] = [
  T("Алматы", "Almaty"), T("Астана", "Astana"), T("Шымкент", "Shymkent"), T("Караганда", "Karaganda"), T("Актау", "Aktau"),
  T("Атырау", "Atyrau"), T("Туркестан", "Turkestan"), T("Тараз", "Taraz"), T("Павлодар", "Pavlodar"), T("Кызылорда", "Kyzylorda"),
  T("Семей", "Semey"), T("Костанай", "Kostanay"), T("Ташкент", "Tashkent"), T("Бишкек", "Bishkek"),
];
