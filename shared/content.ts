export type SportItem = {
  id: string;
  name: string;
  short: string;
  description: string;
  presence: string;
  image: string;
  imageAlt: string;
  competitions: string[];
};

export type Athlete = {
  id: string;
  name: string;
  country: string;
  countryLabel?: string;
  flag: string;
  sport: string;
  role: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  introduction: string;
  achievements: string[];
  sourceTitle: string;
  sourceUrl: string;
  additionalSources?: { title: string; url: string }[];
};

export type Country = {
  id: string;
  name: string;
  flag: string;
  region: string;
  image: string;
  imageAlt: string;
  introduction: string;
  sports: string[];
  athleteIds: string[];
  achievements: string[];
  sourceTitle: string;
  sourceUrl: string;
};

export type Story = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  sample: boolean;
  sourceTitle?: string;
  sourceUrl?: string;
  body: string[];
};

export type SportingEventStatus = "upcoming" | "in-progress" | "completed";

export type SportingEvent = {
  id: string;
  name: string;
  sport: string;
  date: string;
  location: string;
  status: SportingEventStatus;
  startDate?: string;
  endDate?: string;
  details: string;
  participants?: string;
  result?: string;
  sourceTitle: string;
  sourceUrl: string;
  dateSourceTitle?: string;
  dateSourceUrl?: string;
};

export function getSportingEventStatus(event: SportingEvent, now = new Date()): SportingEventStatus {
  if (!event.startDate || !event.endDate) return event.status;

  const today = now.toISOString().slice(0, 10);
  if (today < event.startDate) return "upcoming";
  if (today <= event.endDate) return "in-progress";
  return "completed";
}

export const SPORTS: SportItem[] = [
  {
    id: "football",
    name: "Football",
    short: "The beautiful game, told across the whole continent.",
    description: "Follow national teams, club football, women's competitions and the people building the game in every region.",
    presence: "Football brings together local clubs, national teams and supporters across Africa. Our coverage makes room for women's football, youth pathways and the scenes beyond the headline fixture.",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-1-8834609e.webp",
    imageAlt: "African women footballers contesting the ball in a floodlit match",
    competitions: ["Africa Cup of Nations", "CAF Champions League", "Women's Africa Cup of Nations"],
  },
  {
    id: "athletics",
    name: "Athletics",
    short: "Track, road, field and the athletes setting the pace.",
    description: "From track and road running to jumps and throws, meet African athletes on stages at home and around the world.",
    presence: "Athletics spans track, road, cross-country and field events. African athletes and federations are part of the sport's global competition calendar; this page follows the people behind those performances.",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-2-1f48dd1c.webp",
    imageAlt: "Women distance runners racing together on an outdoor track",
    competitions: ["World Athletics Championships", "Diamond League", "African Athletics Championships"],
  },
  {
    id: "basketball",
    name: "Basketball",
    short: "Fast breaks, rising leagues and a game with global reach.",
    description: "Meet players, national teams, coaches and communities growing the game on courts throughout Africa.",
    presence: "Indoor leagues, national-team competition and community courts give basketball many entry points. We follow both the men's and women's game and the routes connecting African players with the wider sport.",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-4-15ab3bce.webp",
    imageAlt: "African women's basketball players moving the ball in an indoor game",
    competitions: ["FIBA AfroBasket", "FIBA Women's AfroBasket", "Basketball Africa League"],
  },
  {
    id: "netball",
    name: "Netball",
    short: "A high-skill team sport with stories worth a bigger stage.",
    description: "Follow African netball teams, standout players, development and the conversations shaping opportunities for the game.",
    presence: "Netball has organised participation in several African countries. We give the sport dedicated space for national teams, club competition and the women athletes who keep it moving.",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-2-41ad8ec5.webp",
    imageAlt: "African women netball players contesting a high pass near the ring",
    competitions: ["Netball World Cup", "Africa Netball Cup", "Commonwealth Games"],
  },
  {
    id: "rugby",
    name: "Rugby",
    short: "From grassroots clubs to the biggest international stages.",
    description: "Explore rugby union and sevens, the national teams, communities and leaders carrying African rugby forward.",
    presence: "African rugby includes union, sevens, domestic clubs and national sides. The sport's stories reach beyond match day to coaching, schools and supporters across the region.",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-5-c68712fc.webp",
    imageAlt: "African rugby players in a close contest during a match",
    competitions: ["Rugby World Cup", "World Rugby Sevens Series", "Rugby Africa Cup"],
  },
  {
    id: "volleyball",
    name: "Volleyball",
    short: "Indoor rallies and beach courts from coast to coast.",
    description: "Follow national programs, club teams and players making African volleyball visible.",
    presence: "Indoor and beach volleyball offer distinct pathways for athletes and fans. This page tracks continental competitions and the people building the game.",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-3-a9fec504.webp",
    imageAlt: "African women's volleyball player jumping to spike over the net",
    competitions: ["African Nations Volleyball Championship", "FIVB Volleyball World Championships", "Beach Volleyball Continental Cup"],
  },
  {
    id: "handball",
    name: "Handball",
    short: "Court speed, team play and African champions.",
    description: "Discover handball athletes and competitions across the continent, with dedicated coverage of both women's and men's teams.",
    presence: "Handball is a fast indoor team game with national federations and championship pathways across Africa. We follow club, country and international stories.",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-4-15247d6e.webp",
    imageAlt: "African handball player driving toward goal in an indoor match",
    competitions: ["African Men's Handball Championship", "African Women's Handball Championship", "IHF World Championships"],
  },
  {
    id: "swimming",
    name: "Swimming",
    short: "Pool lanes, open water and a deep well of talent.",
    description: "Celebrate African swimmers across breaststroke, freestyle, distance and open-water disciplines.",
    presence: "African swimmers compete in pool and open-water events, from domestic meets to Olympic and world stages. We tell the stories behind training, breakthrough moments and the sport's future.",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-3-df6bcea0.webp",
    imageAlt: "African woman swimmer competing in a breaststroke race",
    competitions: ["World Aquatics Championships", "African Swimming Championships", "Olympic Games"],
  },
  {
    id: "tennis",
    name: "Tennis",
    short: "The court is global. The stories start here.",
    description: "From junior pathways to major finals, follow African tennis players and the work that supports them.",
    presence: "African players take part across junior, professional and team competitions. Coverage spans singles and doubles, tournaments, coaching and development.",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-5-e8c273c9.webp",
    imageAlt: "North African woman tennis player striking a forehand from the baseline",
    competitions: ["Grand Slam tournaments", "Billie Jean King Cup", "Davis Cup"],
  },
  {
    id: "boxing",
    name: "Boxing",
    short: "Punches, preparation and hard-earned rounds.",
    description: "Explore amateur and professional boxing through African fighters, gyms, coaches and competition.",
    presence: "Boxing's African stories span amateur pathways, national teams and professional bouts. We bring attention to fighters and the people supporting them between rounds.",
    image: "/images/hfi1opeqg8s4oziakca9sb-image-1-9f896c63.webp",
    imageAlt: "African woman boxer focused inside a competition ring",
    competitions: ["Olympic boxing", "African Boxing Championships", "World Boxing Championships"],
  },
  {
    id: "cricket",
    name: "Cricket",
    short: "A full game, across formats and generations.",
    description: "Follow African cricket across national sides, domestic competition, women's teams and the next generation.",
    presence: "The game includes long-form and limited-overs competition, regional qualifiers and women's cricket. African teams and players are part of those international pathways.",
    image: "/images/hfi1opeqg8s4oziakca9sb-image-2-a568e02d.webp",
    imageAlt: "African woman batter playing a cricket shot on a green ground",
    competitions: ["ICC Cricket World Cup", "ICC Women's T20 World Cup", "ICC Under-19 World Cups"],
  },
  {
    id: "hockey",
    name: "Hockey",
    short: "Field and indoor hockey, with room for every player.",
    description: "Discover African hockey teams, competitions and athletes across the field and indoor game.",
    presence: "Hockey is played across Africa in school, club and international settings. We keep both women's and men's competition in the picture.",
    image: "/images/hfi1opeqg8s4oziakca9sb-image-3-56e5b8b7.webp",
    imageAlt: "African women field hockey players challenging for the ball",
    competitions: ["FIH Hockey World Cup", "African Hockey Road to Olympic Games", "FIH Nations Cup"],
  },
  {
    id: "other",
    name: "Other Sports",
    short: "More disciplines. More ways to take part.",
    description: "Go beyond the usual headlines with African stories in cycling, judo, surfing, athletics and more.",
    presence: "A continent-wide sports hub should leave room for emerging and underreported disciplines. This section is a doorway to stories that do not always fit a single category.",
    image: "/images/c4x4ljryjgzbktyhqjgqkf-image-1-c048b2af.webp",
    imageAlt: "African woman fencer competing in an indoor fencing arena",
    competitions: ["Olympic Games", "African Games", "World Championships across disciplines"],
  },
];

export const ATHLETES: Athlete[] = [
  {
    id: "faith-kipyegon",
    name: "Faith Kipyegon",
    country: "Kenya",
    flag: "🇰🇪",
    sport: "Athletics",
    role: "Middle-distance runner",
    image: "/images/faith-kipyegon-15f833ce.jpg",
    imageAlt: "Faith Kipyegon racing in a World Athletics competition",
    imageCredit: "World Athletics",
    introduction: "The Kenyan middle-distance runner made history in the women's 1500m at Paris 2024.",
    achievements: ["Won her third successive Olympic 1500m title at Paris 2024.", "World Athletics reported her 3:51.29 performance as an Olympic record and the first three-gold Olympic run by a woman in one track discipline."],
    sourceTitle: "Kipyegon claims historic third 1500m title in Olympic record",
    sourceUrl: "https://worldathletics.org/competitions/olympic-games/la28/news/article/paris-2024-olympics-report-women-1500m",
  },
  {
    id: "letsile-tebogo",
    name: "Letsile Tebogo",
    country: "Botswana",
    flag: "🇧🇼",
    sport: "Athletics",
    role: "Sprinter",
    image: "/images/letsile-tebogo-5c7e7934.jpg",
    imageAlt: "Letsile Tebogo representing Botswana at an athletics competition",
    imageCredit: "Olympics.com",
    introduction: "The Botswana sprinter won the men's 200m at Paris 2024, a historic first for his country and for African athletes in that Olympic event.",
    achievements: ["Won the men's 200m at the Paris 2024 Olympic Games.", "The Olympics profile identifies him as Botswana's first Olympic gold medallist and the first African to win Olympic gold in the men's 200m."],
    sourceTitle: "Letsile Tebogo — Olympics.com athlete profile",
    sourceUrl: "https://www.olympics.com/en/athletes/letsile-tebogo",
  },
  {
    id: "tatjana-smith",
    name: "Tatjana Smith",
    country: "South Africa",
    flag: "🇿🇦",
    sport: "Swimming",
    role: "Breaststroke swimmer",
    image: "/images/tatjana-smith-3f37baf5.jpg",
    imageAlt: "Tatjana Smith at an Olympic swimming competition",
    imageCredit: "Olympics.com",
    introduction: "South African breaststroke swimmer Tatjana Smith has earned medals at Tokyo 2020 and Paris 2024.",
    achievements: ["Won 200m breaststroke gold and 100m breaststroke silver at Tokyo 2020.", "Won 100m breaststroke gold and 200m breaststroke silver at Paris 2024."],
    sourceTitle: "Tatjana Smith comes out of retirement and eyes LA28",
    sourceUrl: "https://www.olympics.com/en/news/olympic-champion-tatjana-smith-out-of-retirement-swimming",
  },
  {
    id: "ons-jabeur",
    name: "Ons Jabeur",
    country: "Tunisia",
    flag: "🇹🇳",
    sport: "Tennis",
    role: "Singles player",
    image: "/images/ons-jabeur-16e82a0f.png",
    imageAlt: "Ons Jabeur in a portrait on the WTA player profile",
    imageCredit: "WTA Tennis",
    introduction: "The Tunisian tennis player reached a career-high singles ranking of world No. 2 and became a Grand Slam finalist in 2022.",
    achievements: ["The WTA lists a career-high singles ranking of No. 2.", "In 2022, she reached the Wimbledon and US Open finals; the WTA notes she became the first African and Arab woman in the Open Era to reach a Grand Slam final."],
    sourceTitle: "Ons Jabeur — WTA official player profile",
    sourceUrl: "https://www.wtatennis.com/players/316847/ons-jabeur",
  },
  {
    id: "achraf-hakimi",
    name: "Achraf Hakimi",
    country: "Morocco",
    flag: "🇲🇦",
    sport: "Football",
    role: "Footballer",
    image: "/images/achraf-hakimi-bc4cea6a.jpg",
    imageAlt: "Achraf Hakimi representing Morocco in international football",
    imageCredit: "Wikimedia Commons",
    introduction: "The Moroccan footballer was named CAF Men's Player of the Year at the CAF Awards 2025.",
    achievements: ["Named CAF Men's Player of the Year at the CAF Awards 2025."],
    sourceTitle: "Achraf Hakimi, Ghizlane Chebbak lead Morocco's Golden Night at CAF Awards 2025",
    sourceUrl: "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/",
  },
  {
    id: "amy-okonkwo",
    name: "Amy Okonkwo",
    country: "Nigeria",
    flag: "🇳🇬",
    sport: "Basketball",
    role: "Forward",
    image: "/images/amy-okonkwo-524e3e30.png",
    imageAlt: "Amy Okonkwo, Nigerian basketball player, in a FIBA portrait",
    imageCredit: "FIBA",
    introduction: "Nigeria's Amy Okonkwo was named Most Valuable Player at the 2025 FIBA Women's AfroBasket.",
    achievements: ["Won the 2025 FIBA Women's AfroBasket MVP award; Nigeria won a fifth consecutive title."],
    sourceTitle: "Okonkwo wins back-to-back MVP award, headlines 2025 Women's AfroBasket All-Star team",
    sourceUrl: "https://www.fiba.basketball/en/events/fiba-womens-afrobasket-2025/news/okonkwo-wins-back-to-back-mvp-award-headlines-2025-womens-afrobasket-all",
  },
  {
    id: "madina-okot",
    name: "Madina Okot",
    country: "Kenya",
    flag: "🇰🇪",
    sport: "Basketball",
    role: "Center",
    image: "/images/3fryitl8tjrt-21f86731.png",
    imageAlt: "Kenyan WNBA center Madina Okot in her official Atlanta Dream portrait",
    imageCredit: "WNBA",
    introduction: "The Kenyan center was selected 13th overall by the Atlanta Dream in the 2026 WNBA Draft. FIBA notes she was the first Kenyan selected in the first round; two other Kenyans had been drafted before her.",
    achievements: ["Selected 13th overall in the 2026 WNBA Draft by the Atlanta Dream.", "Became the first Kenyan chosen in the first round of the WNBA Draft; she was not the first Kenyan ever drafted."],
    sourceTitle: "FIBA: Madina Okot is the first Kenyan drafted in the first round",
    sourceUrl: "https://about.fiba.basketball/en/news/madina-okot-the-first-kenyan-drafted-in-the-1st-round-of-the-wnba",
    additionalSources: [
      { title: "Madina Okot — official WNBA profile", url: "https://www.wnba.com/player/1643431/madina-okot/profile" },
      { title: "Atlanta Dream: 2026 WNBA Draft picks", url: "https://dream.wnba.com/news/atlanta-dream-targets-size-versatility-and-international-experience-with-three-picks-in-the-2026-wnba-draft" },
    ],
  },
  {
    id: "nneka-ogwumike",
    name: "Nneka Ogwumike",
    country: "Nigeria",
    countryLabel: "Nigerian-American",
    flag: "🇳🇬",
    sport: "Basketball",
    role: "WNBA forward",
    image: "/images/nneka-ogwumike-1fe41754.png",
    imageAlt: "Nigerian-American WNBA forward Nneka Ogwumike in a player portrait",
    imageCredit: "WNBA",
    introduction: "Nigerian-American WNBA forward Nneka Ogwumike was the 2012 No. 1 draft pick, the 2016 league MVP and a 2016 WNBA champion. Her parents were born in Nigeria; her profile distinguishes that heritage from her U.S. national-team career.",
    achievements: ["Selected No. 1 overall in the 2012 WNBA Draft and named WNBA Rookie of the Year.", "Won WNBA MVP and the league championship in 2016."],
    sourceTitle: "USA Basketball: Family and Basketball Inseparable for Nneka Ogwumike",
    sourceUrl: "https://www.usab.com/news/2019/10/wnt-nneka-ogwumike-feature",
    additionalSources: [{ title: "Nneka Ogwumike — official WNBA profile", url: "https://www.wnba.com/player/203014/nneka-ogwumike/profile" }],
  },
  {
    id: "arike-ogunbowale",
    name: "Arike Ogunbowale",
    country: "Nigeria",
    countryLabel: "Nigerian-American",
    flag: "🇳🇬",
    sport: "Basketball",
    role: "WNBA guard",
    image: "/images/arike-ogunbowale-467b2fac.jpg",
    imageAlt: "Nigerian-American WNBA guard Arike Ogunbowale in a player portrait",
    imageCredit: "WNBA",
    introduction: "Nigerian-American WNBA guard Arike Ogunbowale was the 2020 league scoring champion and a two-time WNBA All-Star Game MVP. She has spoken about the Nigerian heritage she grew up with.",
    achievements: ["Led the WNBA in scoring in 2020 and was named to the All-WNBA First Team.", "Won WNBA All-Star Game MVP in 2021 and 2024."],
    sourceTitle: "Arike Ogunbowale — official WNBA career biography",
    sourceUrl: "https://www.wnba.com/player/1629481/arike-ogunbowale/bio",
    additionalSources: [{ title: "NBC Sports: Arike Ogunbowale's Nigerian heritage", url: "https://www.nbcsports.com/wnba/news/dallas-wings-arike-ogunbowale-leading-by-example-with-nigerian-heritage-at-heart" }],
  },
  {
    id: "mwai-kumwenda",
    name: "Mwai Kumwenda",
    country: "Malawi",
    flag: "🇲🇼",
    sport: "Netball",
    role: "Netball player",
    image: "/images/mwai-kumwenda-6407abdc.jpg",
    imageAlt: "Malawi netball player Mwai Kumwenda in an international match",
    imageCredit: "IWGA / The World Games",
    introduction: "Malawi netball player Mwai Kumwenda received the Player of the Tournament award at the 2015 Netball World Cup.",
    achievements: ["Named Player of the Tournament at the 2015 Netball World Cup."],
    sourceTitle: "NWC 2015 Player of the Tournament - Mwai Kumwenda",
    sourceUrl: "https://netball.sport/nwc-2015-player-of-the-tournament-mwai-kumwenda/",
  },
  {
    id: "siya-kolisi",
    name: "Siya Kolisi",
    country: "South Africa",
    flag: "🇿🇦",
    sport: "Rugby",
    role: "Rugby union player",
    image: "/images/siya-kolisi-9ddbb49e.jpg",
    imageAlt: "South African rugby captain Siya Kolisi in a match",
    imageCredit: "Reuters",
    introduction: "South Africa captain Siya Kolisi led his team in the 2023 Rugby World Cup final.",
    achievements: ["South Africa's 2023 final win made it the first nation to claim four men's Rugby World Cup titles."],
    sourceTitle: "South Africa win tense final to claim fourth Rugby World Cup",
    sourceUrl: "https://www.world.rugby/news/888593/nzl-11-12-rsa-south-africa-win-tense-final-to-claim-fourth-rugby-world-cup",
  },
  {
    id: "oussama-ben-romdhane",
    name: "Oussama Ben Romdhane",
    country: "Tunisia",
    flag: "🇹🇳",
    sport: "Volleyball",
    role: "Volleyball player",
    image: "/images/oussama-ben-romdhane-055cd5b4.jpg",
    imageAlt: "Tunisian volleyball player Oussama Ben Romdhane in a competition",
    imageCredit: "FIVB",
    introduction: "The Tunisian volleyball player was named MVP of the 2026 CAVB Men's African Nations Championship.",
    achievements: ["Named Most Valuable Player at the 2026 African Nations Championship, won by Tunisia."],
    sourceTitle: "Oussama Ben Romdhane celebrates first African title as Olympic dream draws closer",
    sourceUrl: "https://www.fivb.com/oussama-ben-romdhane-celebrates-first-african-title-as-olympic-dream-draws-closer/",
  },
  {
    id: "wael-aly",
    name: "Wael Aly",
    country: "Egypt",
    flag: "🇪🇬",
    sport: "Handball",
    role: "Handball player and coach",
    image: "/images/wael-aly-fbfd6439.jpg",
    imageAlt: "Egyptian handball figure Wael Aly in an IHF feature",
    imageCredit: "International Handball Federation",
    introduction: "The International Handball Federation documents Wael Aly's world championship success in indoor, beach and wheelchair handball.",
    achievements: ["The IHF reports he is the only player and head coach to win gold in all three of its official handball disciplines."],
    sourceTitle: "History-maker Wael Aly completes unique trio of handball world championship golds",
    sourceUrl: "https://www.ihf.info/media-center/news/bright-light-history-maker-wael-aly-completes-unique-trio-handball-world",
  },
  {
    id: "imane-khelif",
    name: "Imane Khelif",
    country: "Algeria",
    flag: "🇩🇿",
    sport: "Boxing",
    role: "Boxer",
    image: "/images/imane-khelif-5eb523a1.jpg",
    imageAlt: "Algerian boxer Imane Khelif during a boxing bout",
    imageCredit: "PBS NewsHour",
    introduction: "Algerian boxer Imane Khelif won the women's 66kg title at the Paris 2024 Olympic Games.",
    achievements: ["Won Olympic gold in the women's 66kg boxing event at Paris 2024."],
    sourceTitle: "Paris 2024 boxing: Imane Khelif of Algeria takes home Olympic gold in women's 66kg",
    sourceUrl: "https://www.olympics.com/en/news/paris-2024-boxing-women-imane-khelif-algeria-gold",
  },
  {
    id: "quinton-de-kock",
    name: "Quinton de Kock",
    country: "South Africa",
    flag: "🇿🇦",
    sport: "Cricket",
    role: "Wicketkeeper-batter",
    image: "/images/quinton-de-kock-c5491071.png",
    imageAlt: "South African cricketer Quinton de Kock on his ICC profile",
    imageCredit: "ICC",
    introduction: "South Africa's Quinton de Kock finished the 2023 ICC Men's Cricket World Cup with a tournament record described by the ICC.",
    achievements: ["Scored 594 runs; the ICC identifies it as the highest tally by a wicketkeeper-batter in a single World Cup edition."],
    sourceTitle: "A tournament of wonders: All the records that broke at the Cricket World Cup 2023",
    sourceUrl: "https://www.icc-cricket.com/tournaments/cricketworldcup/news/a-tournament-of-wonders-all-the-records-that-broke-at-the-cricket-world-cup-2023",
  },
  {
    id: "marsha-cox",
    name: "Marsha Cox",
    country: "South Africa",
    flag: "🇿🇦",
    sport: "Hockey",
    role: "Field hockey player",
    image: "/images/marsha-cox-19057a32.png",
    imageAlt: "South African hockey player Marsha Cox in a FIH feature",
    imageCredit: "FIH Hockey",
    introduction: "A South African hockey captain and Olympian whose long international career is documented by the International Hockey Federation.",
    achievements: ["Represented South Africa 347 times over a 14-year career and competed at three Olympic Games, according to FIH."],
    sourceTitle: "Being an Olympian is something I am forever grateful for, says South Africa icon Marsha Cox",
    sourceUrl: "https://www.fih.ch/news/being-an-olympian-is-something-i-am-forever-grateful-for-says-south-africa-icon-marsha-cox/",
  },
  {
    id: "gary-player",
    name: "Gary Player",
    country: "South Africa",
    flag: "🇿🇦",
    sport: "Other Sports",
    role: "Golfer",
    image: "/images/gary-player-327ae096.jpg",
    imageAlt: "South African golfer Gary Player pictured on The Open profile",
    imageCredit: "The Open",
    introduction: "South African golfer Gary Player is a three-time Open Championship winner.",
    achievements: ["Won The Open Championship in 1959, 1968 and 1974."],
    sourceTitle: "Gary Player — The Open Championship profile",
    sourceUrl: "https://www.theopen.com/players/gary-player",
  },
];

export const COUNTRIES: Country[] = [
  {
    id: "kenya",
    name: "Kenya",
    flag: "🇰🇪",
    region: "East Africa",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-2-1f48dd1c.webp",
    imageAlt: "Kenyan runners competing on a track",
    introduction: "A country whose athletes have long drawn global attention to track and road running. Explore the people and disciplines shaping Kenya's sporting identity.",
    sports: ["Athletics", "Football", "Rugby", "Volleyball", "Netball"],
    athleteIds: ["faith-kipyegon", "madina-okot"],
    achievements: ["Faith Kipyegon won her third successive Olympic 1500m title at Paris 2024."],
    sourceTitle: "World Athletics: Faith Kipyegon's third successive Olympic 1500m title",
    sourceUrl: "https://worldathletics.org/competitions/olympic-games/la28/news/article/paris-2024-olympics-report-women-1500m",
  },
  {
    id: "botswana",
    name: "Botswana",
    flag: "🇧🇼",
    region: "Southern Africa",
    image: "/images/letsile-tebogo-5c7e7934.jpg",
    imageAlt: "Botswana sprinter Letsile Tebogo on the international athletics stage",
    introduction: "Botswana's sporting identity includes a historic Olympic sprint milestone and a growing presence in regional and global competition.",
    sports: ["Athletics", "Football", "Netball"],
    athleteIds: ["letsile-tebogo"],
    achievements: ["Letsile Tebogo became Botswana's first Olympic gold medallist at Paris 2024."],
    sourceTitle: "Letsile Tebogo — Olympics.com athlete profile",
    sourceUrl: "https://www.olympics.com/en/athletes/letsile-tebogo",
  },
  {
    id: "south-africa",
    name: "South Africa",
    flag: "🇿🇦",
    region: "Southern Africa",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-3-df6bcea0.webp",
    imageAlt: "South African swimmer competing in an indoor pool",
    introduction: "South Africa's sport spans swimming, rugby, cricket, football and hockey, among many other disciplines.",
    sports: ["Rugby", "Swimming", "Cricket", "Football", "Hockey"],
    athleteIds: ["tatjana-smith", "siya-kolisi", "quinton-de-kock", "marsha-cox", "gary-player"],
    achievements: ["Tatjana Smith won breaststroke medals at Tokyo 2020 and Paris 2024."],
    sourceTitle: "Tatjana Smith's Olympic swimming achievements",
    sourceUrl: "https://www.olympics.com/en/news/olympic-champion-tatjana-smith-out-of-retirement-swimming",
  },
  {
    id: "tunisia",
    name: "Tunisia",
    flag: "🇹🇳",
    region: "North Africa",
    image: "/images/ons-jabeur-16e82a0f.png",
    imageAlt: "Tunisia's Ons Jabeur on the official WTA player profile",
    introduction: "Tennis is one of the sports through which Tunisia has reached global audiences. Follow its athletes and broader sporting community.",
    sports: ["Tennis", "Football", "Handball", "Athletics"],
    athleteIds: ["ons-jabeur", "oussama-ben-romdhane"],
    achievements: ["The WTA describes Ons Jabeur as the first African and Arab woman in the Open Era to reach a Grand Slam final."],
    sourceTitle: "Ons Jabeur — WTA official player profile",
    sourceUrl: "https://www.wtatennis.com/players/316847/ons-jabeur",
  },
  {
    id: "malawi",
    name: "Malawi",
    flag: "🇲🇼",
    region: "Southern Africa",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-2-41ad8ec5.webp",
    imageAlt: "African netball players in an international match",
    introduction: "Malawi is among the African countries where netball has a dedicated national following and an important place in conversations about women's sport.",
    sports: ["Netball", "Football", "Athletics"],
    athleteIds: ["mwai-kumwenda"],
    achievements: ["Malawian netballer Mwai Kumwenda was named Player of the Tournament at the 2015 Netball World Cup."],
    sourceTitle: "World Netball: Mwai Kumwenda — Player of the Tournament",
    sourceUrl: "https://netball.sport/nwc-2015-player-of-the-tournament-mwai-kumwenda/",
  },
  {
    id: "nigeria",
    name: "Nigeria",
    flag: "🇳🇬",
    region: "West Africa",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-4-15ab3bce.webp",
    imageAlt: "African women basketball players competing on an indoor court",
    introduction: "Nigeria's sporting stories reach across team and individual sports, from basketball and football to athletics and boxing.",
    sports: ["Basketball", "Football", "Athletics", "Boxing", "Cricket"],
    athleteIds: ["amy-okonkwo", "nneka-ogwumike", "arike-ogunbowale"],
    achievements: ["Nigerian basketball player Amy Okonkwo was named Most Valuable Player at the 2025 FIBA Women's AfroBasket."],
    sourceTitle: "FIBA: Amy Okonkwo wins back-to-back Women's AfroBasket MVP awards",
    sourceUrl: "https://www.fiba.basketball/en/events/fiba-womens-afrobasket-2025/news/okonkwo-wins-back-to-back-mvp-award-headlines-2025-womens-afrobasket-all",
  },
  {
    id: "morocco",
    name: "Morocco",
    flag: "🇲🇦",
    region: "North Africa",
    image: "/images/achraf-hakimi-bc4cea6a.jpg",
    imageAlt: "Moroccan footballer Achraf Hakimi representing his country",
    introduction: "Moroccan sport spans football and other disciplines, with athletes who compete on continental and global stages.",
    sports: ["Football", "Athletics", "Boxing", "Basketball"],
    athleteIds: ["achraf-hakimi"],
    achievements: ["Achraf Hakimi was named CAF Men's Player of the Year at the CAF Awards 2025."],
    sourceTitle: "CAF Awards 2025: Achraf Hakimi named Men's Player of the Year",
    sourceUrl: "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/",
  },
  {
    id: "algeria",
    name: "Algeria",
    flag: "🇩🇿",
    region: "North Africa",
    image: "/images/imane-khelif-5eb523a1.jpg",
    imageAlt: "Algerian boxer Imane Khelif in an Olympic competition",
    introduction: "Explore Algeria's sporting identity through its national teams, individual athletes and international competition.",
    sports: ["Boxing", "Football", "Athletics", "Handball"],
    athleteIds: ["imane-khelif"],
    achievements: ["Imane Khelif won Olympic gold in the women's 66kg boxing event at Paris 2024."],
    sourceTitle: "Olympics.com: Imane Khelif wins Paris 2024 women's 66kg gold",
    sourceUrl: "https://www.olympics.com/en/news/paris-2024-boxing-women-imane-khelif-algeria-gold",
  },
  {
    id: "egypt",
    name: "Egypt",
    flag: "🇪🇬",
    region: "North Africa",
    image: "/images/wael-aly-fbfd6439.jpg",
    imageAlt: "Egyptian handball figure Wael Aly in an International Handball Federation feature",
    introduction: "Egypt's sporting stories stretch across team and individual competition, including handball, football and other disciplines.",
    sports: ["Handball", "Football", "Squash", "Athletics"],
    athleteIds: ["wael-aly"],
    achievements: ["The IHF documents Wael Aly's world championship golds in indoor, beach and wheelchair handball."],
    sourceTitle: "IHF: Wael Aly completes the trio of handball world championship golds",
    sourceUrl: "https://www.ihf.info/media-center/news/bright-light-history-maker-wael-aly-completes-unique-trio-handball-world",
  },
];

export type AthleteHighlight = {
  athlete: string;
  country: string;
  sport: string;
  achievement: string;
  sourceTitle: string;
  sourceUrl: string;
};

export const ATHLETE_HIGHLIGHTS: AthleteHighlight[] = [
  {
    athlete: "Achraf Hakimi",
    country: "Morocco",
    sport: "Football",
    achievement: "Named CAF Men's Player of the Year at the 2025 CAF Awards.",
    sourceTitle: "Achraf Hakimi, Ghizlane Chebbak lead Morocco's Golden Night at CAF Awards 2025",
    sourceUrl: "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/",
  },
  {
    athlete: "Amy Okonkwo",
    country: "Nigeria",
    sport: "Basketball",
    achievement: "Named Most Valuable Player at the 2025 FIBA Women's AfroBasket, where Nigeria won a fifth consecutive title.",
    sourceTitle: "Okonkwo wins back-to-back MVP award, headlines 2025 Women's AfroBasket All-Star team",
    sourceUrl: "https://www.fiba.basketball/en/events/fiba-womens-afrobasket-2025/news/okonkwo-wins-back-to-back-mvp-award-headlines-2025-womens-afrobasket-all",
  },
  {
    athlete: "Mwai Kumwenda",
    country: "Malawi",
    sport: "Netball",
    achievement: "Named Player of the Tournament at the 2015 Netball World Cup.",
    sourceTitle: "NWC 2015 Player of the Tournament - Mwai Kumwenda",
    sourceUrl: "https://netball.sport/nwc-2015-player-of-the-tournament-mwai-kumwenda/",
  },
  {
    athlete: "Siya Kolisi",
    country: "South Africa",
    sport: "Rugby",
    achievement: "As South Africa captain, he led the team in the 2023 Rugby World Cup final; the win gave South Africa its fourth men's Rugby World Cup title.",
    sourceTitle: "South Africa win tense final to claim fourth Rugby World Cup",
    sourceUrl: "https://www.world.rugby/news/888593/nzl-11-12-rsa-south-africa-win-tense-final-to-claim-fourth-rugby-world-cup",
  },
  {
    athlete: "Oussama Ben Romdhane",
    country: "Tunisia",
    sport: "Volleyball",
    achievement: "Named Most Valuable Player of the 2026 CAVB Men's African Nations Championship, won by Tunisia.",
    sourceTitle: "Oussama Ben Romdhane celebrates first African title as Olympic dream draws closer",
    sourceUrl: "https://www.fivb.com/oussama-ben-romdhane-celebrates-first-african-title-as-olympic-dream-draws-closer/",
  },
  {
    athlete: "Wael Aly",
    country: "Egypt",
    sport: "Handball",
    achievement: "The International Handball Federation reports that he is the only player and head coach to win gold in all three official IHF disciplines: indoor, beach and wheelchair handball.",
    sourceTitle: "History-maker Wael Aly completes unique trio of handball world championship golds",
    sourceUrl: "https://www.ihf.info/media-center/news/bright-light-history-maker-wael-aly-completes-unique-trio-handball-world",
  },
  {
    athlete: "Imane Khelif",
    country: "Algeria",
    sport: "Boxing",
    achievement: "Won the women's 66kg boxing gold medal at the Paris 2024 Olympic Games.",
    sourceTitle: "Paris 2024 boxing: Imane Khelif of Algeria takes home Olympic gold in women's 66kg",
    sourceUrl: "https://www.olympics.com/en/news/paris-2024-boxing-women-imane-khelif-algeria-gold",
  },
  {
    athlete: "Quinton de Kock",
    country: "South Africa",
    sport: "Cricket",
    achievement: "Scored 594 runs at the 2023 ICC Men's Cricket World Cup; the ICC identifies this as the highest runs tally by a wicketkeeper-batter in a single World Cup edition.",
    sourceTitle: "A tournament of wonders: All the records that broke at the Cricket World Cup 2023",
    sourceUrl: "https://www.icc-cricket.com/tournaments/cricketworldcup/news/a-tournament-of-wonders-all-the-records-that-broke-at-the-cricket-world-cup-2023",
  },
  {
    athlete: "Marsha Cox",
    country: "South Africa",
    sport: "Hockey",
    achievement: "The International Hockey Federation records 347 South Africa appearances over a 14-year career and participation at three Olympic Games.",
    sourceTitle: "South Africa icon Marsha Cox looks back on an Olympic career",
    sourceUrl: "https://www.fih.ch/news/being-an-olympian-is-something-i-am-forever-grateful-for-says-south-africa-icon-marsha-cox/",
  },
  {
    athlete: "Gary Player",
    country: "South Africa",
    sport: "Golf",
    achievement: "Won The Open Championship in 1959, 1968 and 1974.",
    sourceTitle: "Gary Player — The Open Championship profile",
    sourceUrl: "https://www.theopen.com/players/gary-player",
  },
];

export const STORIES: Story[] = [
  {
    id: "more-than-a-medal",
    title: "More than a medal: how an athlete's story begins long before the final lap",
    excerpt: "From local training grounds to the biggest stage, follow the people, preparation and communities behind African athletics.",
    category: "Athletics",
    date: "5 Nov 2026",
    author: "African Sports Hub Desk",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-2-1f48dd1c.webp",
    imageAlt: "Women runners rounding a curve during a track race",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result or a current event.",
      "Athletics is experienced in many places: a school field, a community track, a road race or a national championship. Each one connects aspiring competitors with people who offer coaching, time, equipment and encouragement.",
      "African Sports Hub will use stories like this to look beyond the medal ceremony and make room for athletes, organizers and communities from across the continent.",
    ],
  },
  {
    id: "jabeur-wimbledon-2022",
    title: "Ons Jabeur's Wimbledon final: a Tunisian milestone",
    excerpt: "A source-linked archive of the 2022 final, where Jabeur became the first Tunisian woman to reach a Grand Slam final.",
    category: "Tennis",
    date: "9 Jul 2022 · archived match",
    author: "African Sports Hub · sourced summary",
    image: "/images/ons-jabeur-16e82a0f.png",
    imageAlt: "Tunisian tennis player Ons Jabeur in a WTA profile portrait",
    sample: false,
    sourceTitle: "WTA: Rybakina claims historic Wimbledon title with comeback win over Jabeur",
    sourceUrl: "https://www.wtatennis.com/news/2672634/rybakina-claims-historic-wimbledon-title-with-comeback-win-over-jabeur",
    body: [
      "On 9 July 2022, Elena Rybakina defeated Tunisia's Ons Jabeur in the Wimbledon women's singles final, 3–6, 6–2, 6–2.",
      "The WTA's match report records Jabeur as the first Tunisian and Arab woman to reach a Grand Slam final. This is an archived event summary, not a recent result.",
    ],
  },
  {
    id: "volleyball-beyond-the-rally",
    title: "Volleyball deserves space beyond the final rally",
    excerpt: "A sample editorial feature about the players, teams and competitions behind African volleyball.",
    category: "Volleyball",
    date: "5 Nov 2026 · sample editorial",
    author: "African Sports Hub Desk",
    image: SPORTS.find((sport) => sport.id === "volleyball")!.image,
    imageAlt: "African volleyball player rising to spike over the net",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result, competition ranking or current event.",
      "Volleyball coverage can feature the athletes on court, their clubs and national teams, and the competitions that bring supporters together.",
      "The point of this example is to give a less-publicised discipline a visible news category without inventing a result or statistic.",
    ],
  },
  {
    id: "wafcon-2026-final",
    title: "Cameroon wins first WAFCON title with 3–0 final victory",
    excerpt: "Cameroon beat debutants Malawi in Rabat on 16 August 2026 to lift its first Women's Africa Cup of Nations trophy.",
    category: "Football",
    date: "16 Aug 2026 · final result",
    author: "African Sports Hub · sourced summary",
    image: SPORTS.find((sport) => sport.id === "football")!.image,
    imageAlt: "African women's football match during an international competition",
    sample: false,
    sourceTitle: "Olympics.com: Cameroon defeat Malawi to win first WAFCON title",
    sourceUrl: "https://www.olympics.com/en/news/wafcon-2026-cameroon-defeat-malawi-to-win-first-ever-women-s-africa-cup-of-nations-title",
    body: [
      "Cameroon defeated debutants Malawi 3–0 in the Women's Africa Cup of Nations final at Prince Moulay El Hassan Stadium in Rabat on 16 August 2026.",
      "Marie Ngah scored twice and Naomi Ndjoah Eto added a goal. The official tournament report records the result as Cameroon's first WAFCON title.",
      "This historical event summary is based on the published tournament report, not a live match update. The source includes the match details and tournament context.",
    ],
  },
  {
    id: "womens-afrobasket-2025",
    title: "Nigeria takes a fifth consecutive Women's AfroBasket title",
    excerpt: "A source-linked record of Nigeria's 2025 final win over Mali in Abidjan, with Amy Okonkwo named tournament MVP.",
    category: "International Competitions",
    date: "3 Aug 2025 · event result",
    author: "African Sports Hub · sourced summary",
    image: "/images/amy-okonkwo-524e3e30.png",
    imageAlt: "Nigerian basketball player Amy Okonkwo in her FIBA profile portrait",
    sample: false,
    sourceTitle: "FIBA Women's AfroBasket 2025 official event and final pages",
    sourceUrl: "https://www.fiba.basketball/en/events/fiba-womens-afrobasket-2025",
    body: [
      "FIBA's official tournament record lists Nigeria's 78–64 final win over Mali at the Women's AfroBasket in Abidjan on 3 August 2025.",
      "Nigeria secured a fifth consecutive title, and Nigerian forward Amy Okonkwo was named the tournament's Most Valuable Player.",
      "This is a historical event summary based on FIBA's published records, not a live result. Follow the source for official tournament and match details.",
    ],
  },
  {
    id: "netball-beyond-the-scoreboard",
    title: "Netball beyond the scoreboard: give the game more space",
    excerpt: "A look at the visibility, pathways and conversations that can help African netball reach more fans.",
    category: "Netball",
    date: "5 Nov 2026",
    author: "African Sports Hub Desk",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-2-41ad8ec5.webp",
    imageAlt: "Netball players contesting a high pass near the goal ring",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result or a current event.",
      "Netball's speed, positional discipline and team connections make it compelling to watch. Regular storytelling can introduce new audiences to the players, coaches and supporters who sustain the sport.",
      "A broader African sports conversation also means asking how access, facilities and media coverage shape opportunities for women's teams.",
    ],
  },
  {
    id: "basketball-new-conversations",
    title: "The basketball conversation should start on the court",
    excerpt: "Community courts, clubs and national-team journeys all deserve a place in the African sports story.",
    category: "Basketball",
    date: "5 Nov 2026",
    author: "African Sports Hub Desk",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-4-15ab3bce.webp",
    imageAlt: "African women basketball players in a fast break",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result or a current event.",
      "Basketball stories stretch from neighborhood courts to domestic leagues and international competition. Giving women's basketball equal room helps audiences see the full scale of the game.",
      "This sample illustrates an editorial lens, not a claim about recent league growth, audience numbers or results.",
    ],
  },
  {
    id: "rugby-people-first",
    title: "Rugby is also about the people building the next team",
    excerpt: "The club volunteers, school coaches and players behind a match are part of the story too.",
    category: "Rugby",
    date: "5 Nov 2026",
    author: "African Sports Hub Desk",
    image: "/images/hqlzf9c0xmie4tgkycezf4-image-5-c68712fc.webp",
    imageAlt: "Rugby players contesting possession during a match",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result or a current event.",
      "A match is only one part of a sport's life. Community teams, age-grade programs and local organizers all help introduce players to rugby and keep them involved.",
      "This sample story signals the kind of people-first coverage African Sports Hub intends to publish, without claiming a particular recent result.",
    ],
  },
  {
    id: "women-in-sport",
    title: "Who gets the headline? Women's sport belongs in the main conversation",
    excerpt: "Coverage choices help decide which athletes fans discover. That makes visibility a sporting issue, not a footnote.",
    category: "Women's Sports",
    date: "5 Nov 2026",
    author: "African Sports Hub Desk",
    image: "/images/jbuyomyeudlgi7xt3borkt-image-5-e8c273c9.webp",
    imageAlt: "Tennis player following through on a forehand",
    sample: true,
    body: [
      "Sample editorial — this demonstration feature is not a report of a new result or a current event.",
      "When women's sport appears only in a side column, audiences miss athletes, rivalries and competitions that deserve serious attention. Consistent coverage makes it easier to follow a season and build a connection with a team.",
      "The Arena presents editorial prompts around this question. This static edition does not collect visitor replies.",
    ],
  },
  {
    id: "imane-khelif-paris-2024",
    title: "Imane Khelif takes Paris 2024 women's boxing gold",
    excerpt: "Algeria's Imane Khelif beat Yang Liu in the Olympic women's 66kg final.",
    category: "Boxing",
    date: "9 Aug 2024 · archived final",
    author: "African Sports Hub · sourced summary",
    image: "/images/imane-khelif-5eb523a1.jpg",
    imageAlt: "Algerian boxer Imane Khelif in an Olympic competition",
    sample: false,
    sourceTitle: "Olympics.com: Imane Khelif wins Paris 2024 women's 66kg gold",
    sourceUrl: "https://www.olympics.com/en/news/paris-2024-boxing-women-imane-khelif-algeria-gold",
    body: [
      "On 9 August 2024 at Stade Roland-Garros, Imane Khelif of Algeria defeated Yang Liu of China to win the Paris 2024 Olympic women's 66kg boxing final.",
      "The Olympics report records the final tally as 5–0. This is an archived competition result, not a current-event update.",
    ],
  },
  {
    id: "wael-aly-three-handball-disciplines",
    title: "Wael Aly completes a rare trio of handball world championship golds",
    excerpt: "The IHF reports Egypt's Wael Aly among the first coach-player figures to win across indoor, beach and wheelchair handball.",
    category: "Handball",
    date: "25 Sep 2024 · IHF report",
    author: "African Sports Hub · sourced summary",
    image: "/images/wael-aly-fbfd6439.jpg",
    imageAlt: "Egyptian handball figure Wael Aly in an IHF profile feature",
    sample: false,
    sourceTitle: "IHF: Wael Aly completes a unique trio of handball world championship golds",
    sourceUrl: "https://www.ihf.info/media-center/news/bright-light-history-maker-wael-aly-completes-unique-trio-handball-world",
    body: [
      "Egypt became the first African side to win the IHF Wheelchair Handball World Championship in 2024, defeating the USA in the final in Cairo.",
      "The IHF's profile records Wael Aly's titles as a player in 1993, captain and assistant coach in the 2004 beach championship, and head coach of the 2024 wheelchair team. The article describes him as the only player and head coach to win gold across all three official IHF disciplines.",
    ],
  },
];

const ARTICLE_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function articleDateValue(label: string) {
  const match = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})/.exec(label);
  if (!match) return 0;
  const month = ARTICLE_MONTHS.indexOf(match[2]!);
  return month < 0 ? 0 : Date.UTC(Number(match[3]), month, Number(match[1]));
}
STORIES.sort((a, b) => articleDateValue(b.date) - articleDateValue(a.date));

export const EVENTS: SportingEvent[] = [
  {
    id: "afcon-qualifiers-2027",
    name: "AFCON PAMOJA 2027 Qualifiers — Matchdays 3–4",
    sport: "Football",
    date: "9–17 Nov 2026",
    location: "Across Africa; individual fixtures to be confirmed by CAF",
    status: "upcoming",
    startDate: "2026-11-09",
    endDate: "2026-11-17",
    details: "CAF's published competition guide lists this window for Matchdays 3 and 4 of the 2027 Africa Cup of Nations qualifying campaign. Confirm individual fixtures with CAF before travel.",
    participants: "AFCON 2027 qualifying teams; confirm individual match fixtures with CAF before travel.",
    sourceTitle: "CAF: Everything you need to know about AFCON PAMOJA 2027",
    sourceUrl: "https://www.cafonline.com/afcon2025/news/everything-you-need-to-know-about-totalenergies-caf-africa-cup-of-nations-pamoja-2027/",
  },
  {
    id: "afcon-2027",
    name: "TotalEnergies CAF Africa Cup of Nations PAMOJA 2027",
    sport: "Football",
    date: "19 Jun–17 Jul 2027",
    location: "Kenya, Tanzania and Uganda",
    status: "upcoming",
    details: "CAF confirms that the opening match is scheduled for 19 June and the final for 17 July 2027. Host cities, stadiums and the detailed match schedule have not yet been announced.",
    participants: "Twenty-four teams are expected; co-hosts Kenya, Tanzania and Uganda qualify automatically.",
    sourceTitle: "CAF: Everything you need to know about AFCON PAMOJA 2027",
    sourceUrl: "https://www.cafonline.com/afcon2025/news/everything-you-need-to-know-about-totalenergies-caf-africa-cup-of-nations-pamoja-2027/",
  },
  {
    id: "la28-games",
    name: "LA28 Olympic Games",
    sport: "Multi-sport",
    date: "14–30 Jul 2028",
    location: "Los Angeles, United States",
    status: "upcoming",
    details: "The LA28 organizing committee has announced the Olympic Games dates. African team and athlete entries will depend on qualification and selection.",
    participants: "Olympic teams from national committees worldwide; African athlete entries depend on qualification and selection.",
    sourceTitle: "LA28: official Olympic and Paralympic Games dates",
    sourceUrl: "https://la28.org/en/newsroom/LA28_Announces_Games_Dates.html",
  },
  {
    id: "wafcon-2026",
    name: "TotalEnergies CAF Women's Africa Cup of Nations Morocco 2026",
    sport: "Football",
    date: "25 Jul–16 Aug 2026",
    location: "Morocco; final at Prince Moulay El Hassan Stadium, Rabat",
    status: "completed",
    details: "CAF announced the rescheduled tournament window; the Olympic competition report records the final and result in Rabat.",
    participants: "Finalists: Cameroon and Malawi.",
    result: "Cameroon defeated Malawi 3–0 and won its first WAFCON title.",
    sourceTitle: "Olympics.com: Cameroon defeat Malawi to win first WAFCON title",
    sourceUrl: "https://www.olympics.com/en/news/wafcon-2026-cameroon-defeat-malawi-to-win-first-ever-women-s-africa-cup-of-nations-title",
    dateSourceTitle: "CAF: rescheduled 2026 tournament dates",
    dateSourceUrl: "https://www.cafonline.com/caf-womens-africa-cup-of-nations/",
  },
  {
    id: "womens-afrobasket-2025",
    name: "FIBA Women's AfroBasket 2025",
    sport: "Basketball",
    date: "26 Jul–3 Aug 2025",
    location: "Palais des Sports de Treichville, Abidjan, Côte d'Ivoire",
    status: "completed",
    details: "The 2025 edition brought together 12 national teams. FIBA's official final page records the championship-deciding game in Abidjan.",
    participants: "Finalists: Nigeria and Mali.",
    result: "Nigeria beat Mali 78–64 in the final and won its fifth consecutive Women's AfroBasket title.",
    sourceTitle: "FIBA Women's AfroBasket 2025 official event and final pages",
    sourceUrl: "https://www.fiba.basketball/en/events/fiba-womens-afrobasket-2025",
  },
  {
    id: "paris-2024-1500m",
    name: "Paris 2024 Olympic women's 1500m — archived result",
    sport: "Athletics",
    date: "10 Aug 2024",
    location: "Stade de France, Saint-Denis, France",
    status: "completed",
    details: "Archived competition result retained as a sourced reference; this is not a recent event listing.",
    result: "Gold: Faith Kipyegon (Kenya), Olympic record 3:51.29. Silver: Jessica Hull. Bronze: Georgia Bell.",
    sourceTitle: "World Athletics: Kipyegon claims historic third 1500m title",
    sourceUrl: "https://worldathletics.org/competitions/olympic-games/la28/news/article/paris-2024-olympics-report-women-1500m",
  },
  {
    id: "wimbledon-2022-womens-final",
    name: "Wimbledon 2022 women's singles final — archived result",
    sport: "Tennis",
    date: "9 Jul 2022",
    location: "Wimbledon, London, United Kingdom",
    status: "completed",
    details: "Archived Grand Slam final entry included for its significance to Tunisian tennis; this is not a recent event listing.",
    participants: "Finalists: Ons Jabeur (Tunisia) and Elena Rybakina (Kazakhstan).",
    result: "Elena Rybakina defeated Ons Jabeur 3–6, 6–2, 6–2; Jabeur finished runner-up.",
    sourceTitle: "WTA: Rybakina claims historic Wimbledon title with comeback win over Jabeur",
    sourceUrl: "https://www.wtatennis.com/news/2672634/rybakina-claims-historic-wimbledon-title-with-comeback-win-over-jabeur",
  },
  {
    id: "paris-2024-mens-200m",
    name: "Paris 2024 Olympic men's 200m — archived result",
    sport: "Athletics",
    date: "8 Aug 2024",
    location: "Stade de France, Saint-Denis, France",
    status: "completed",
    details: "Archived Olympic final result: Letsile Tebogo became Botswana's first Olympic gold medallist.",
    participants: "Medalists: Letsile Tebogo (Botswana), Kenny Bednarek (USA), Noah Lyles (USA).",
    result: "Gold: Letsile Tebogo, 19.46; silver: Kenny Bednarek, 19.62; bronze: Noah Lyles, 19.70.",
    sourceTitle: "World Athletics: Tebogo becomes Botswana's first Olympic champion with 200m win",
    sourceUrl: "https://worldathletics.org/competitions/olympic-games/la28/news/article/paris-2024-olympics-report-men-200m",
  },
  {
    id: "paris-2024-womens-66kg-boxing",
    name: "Paris 2024 Olympic women's 66kg boxing final — archived result",
    sport: "Boxing",
    date: "9 Aug 2024",
    location: "Stade Roland-Garros, Paris, France",
    status: "completed",
    details: "Archived Olympic boxing result for Algerian champion Imane Khelif.",
    participants: "Finalists: Imane Khelif (Algeria) and Yang Liu (China).",
    result: "Imane Khelif defeated Yang Liu 5–0 and won gold.",
    sourceTitle: "Olympics.com: Imane Khelif wins Paris 2024 women's 66kg gold",
    sourceUrl: "https://www.olympics.com/en/news/paris-2024-boxing-women-imane-khelif-algeria-gold",
  },
  {
    id: "ihf-wheelchair-handball-2024",
    name: "3rd IHF Wheelchair Handball World Championship — archived result",
    sport: "Handball",
    date: "16–21 Sep 2024",
    location: "Dr Hassan Moustafa Sports Hall, 6th of October City, Cairo, Egypt",
    status: "completed",
    details: "Egypt hosted the final and became the first African side to win the IHF Wheelchair Handball World Championship.",
    participants: "Finalists: Egypt and the USA; the Egyptian team was coached by Wael Aly.",
    result: "Egypt defeated the USA 2–0 in the final.",
    sourceTitle: "IHF: Wael Aly completes a unique trio of handball world championship golds",
    sourceUrl: "https://www.ihf.info/media-center/news/bright-light-history-maker-wael-aly-completes-unique-trio-handball-world",
    dateSourceTitle: "IHF: official 3rd Wheelchair Handball World Championship event page",
    dateSourceUrl: "https://www.ihf.info/competitions/men/308/3rd-ihf-wheelchair-handball-world-championship-2024-egy/177153",
  },
  {
    id: "rugby-world-cup-2023-final",
    name: "Men's Rugby World Cup 2023 final — archived result",
    sport: "Rugby",
    date: "28 Oct 2023",
    location: "Stade de France, Saint-Denis, France",
    status: "completed",
    details: "Archived final result: South Africa's victory secured a record fourth men's Rugby World Cup title.",
    participants: "Finalists: South Africa and New Zealand.",
    result: "South Africa defeated New Zealand 12–11.",
    sourceTitle: "World Rugby: South Africa win tense final to claim fourth Rugby World Cup",
    sourceUrl: "https://www.world.rugby/news/888593/nzl-11-12-rsa-south-africa-win-tense-final-to-claim-fourth-rugby-world-cup",
    dateSourceTitle: "Rugby World Cup: 2023 tournament archive",
    dateSourceUrl: "https://www.rugbyworldcup.com/2027/en/past-tournaments/2023",
  },
];

export const POLLS = [
  {
    id: "athletics-programme",
    category: "Athletics",
    question: "Which support matters most to a strong athletics programme?",
    options: ["Quality coaching", "Accessible facilities", "Youth competitions", "Athlete funding"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "sport-recognition",
    category: "Across sports",
    question: "Which sport deserves more attention across Africa?",
    options: ["Netball", "Basketball", "Volleyball", "Swimming", "Another sport"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "womens-investment",
    category: "Women's sports",
    question: "What would make the biggest difference for women's sport?",
    options: ["More media coverage", "Better facilities", "Stronger youth pathways", "More investment"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "basketball-visibility",
    category: "Basketball",
    question: "What would help African basketball reach more international fans?",
    options: ["More televised games", "Stronger domestic leagues", "Better development pathways", "More cross-border competition"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "african-event",
    category: "Across sports",
    question: "Which African competition would you most like to follow?",
    options: ["AFCON", "Women's AfroBasket", "African Athletics Championships", "Africa Netball Cup"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "national-sporting-progress",
    category: "Across sports",
    question: "What best shows a country's sporting progress?",
    options: ["More youth pathways", "Better facilities", "Broader sports coverage", "Stronger international results"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "basketball-youth-pathways",
    category: "Basketball",
    question: "What would help the next generation of African basketball players most?",
    options: ["More youth academies", "Better coaching", "More regular competition", "Scholarships and travel support"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "womens-basketball-leagues",
    category: "Women's sports",
    question: "Which change would most strengthen women's basketball leagues in Africa?",
    options: ["More investment", "Longer seasons", "More media coverage", "Better player development"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "basketball-fans",
    category: "Basketball",
    question: "What would bring more fans to African basketball?",
    options: ["More televised games", "Accessible tickets", "Stronger local rivalries", "More community events"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "global-pathways",
    category: "Across sports",
    question: "What is the biggest barrier to African athletes reaching global leagues?",
    options: ["Scouting access", "Funding and travel", "Coaching opportunities", "Media visibility"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "girls-community-sport",
    category: "Women's sports",
    question: "What would make it easier for girls to stay in sport?",
    options: ["Safe local facilities", "More girls' teams", "Supportive coaching", "Better school pathways"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "african-sports-media",
    category: "Across sports",
    question: "Which change would most improve coverage of African sports?",
    options: ["More local reporting", "More live broadcasts", "More women's sport coverage", "More stories beyond football"],
    status: "active" as const,
    closesAt: null as string | null,
  },
  {
    id: "continental-club-competition",
    category: "Across sports",
    question: "What would help more African fans follow continental club competitions?",
    options: ["A clearer calendar", "More regional tournaments", "Better broadcast access", "Stronger club partnerships"],
    status: "active" as const,
    closesAt: null as string | null,
  },
];

export const DISCUSSION_PROMPTS = [
  { id: "prompt-football-coverage", title: "Why does football receive more attention than other sports in Africa?", category: "Across sports" },
  { id: "prompt-netball", title: "What would help Kenya's netball community get the support it needs?", category: "Netball" },
  { id: "prompt-basketball", title: "What is preventing African basketball from growing?", category: "Basketball" },
  { id: "prompt-womens-sport", title: "Are female athletes receiving equal recognition?", category: "Women's sports" },
  { id: "prompt-athletics", title: "Which African country is setting the standard in athletics?", category: "Athletics" },
];

export const CATEGORIES = ["All", "Football", "Athletics", "Basketball", "Netball", "Rugby", "Volleyball", "Tennis", "Boxing", "Handball", "Women's Sports", "International Competitions", "Other Sports"];

export function getSport(slug: string) {
  return SPORTS.find((sport) => sport.id === slug);
}

export function getAthlete(slug: string) {
  return ATHLETES.find((athlete) => athlete.id === slug);
}

export function getCountry(slug: string) {
  return COUNTRIES.find((country) => country.id === slug);
}

export function getStory(slug: string) {
  return STORIES.find((story) => story.id === slug);
}
