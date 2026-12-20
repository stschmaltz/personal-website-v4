export type Show = {
  /** "YYYY-MM-DD", or "YYYY-MM" when only the month is known. */
  date: string;
  /** Headliners. Festival days list each act seen. */
  artists: string[];
  /** Openers. They count toward the most-seen tally. */
  support?: string[];
  tour?: string;
  venue: string;
  /** Omitted for Calgary. */
  city?: string;
  note?: string;
};

/** Tickets in hand. Move an entry to SEEN once the show has happened. */
export const UPCOMING: Show[] = [
  { date: "2027-02-19", artists: ["The OBGMs"], support: ["Good Grief"], venue: "The Palomino" },
  { date: "2027-03-24", artists: ["Death From Above 1979"], tour: "Private Lives Tour", venue: "The Palace Theatre", note: "rescheduled from Nov 2" },
  { date: "2027-03-28", artists: ["Angine de Poitrine"], tour: "Earth Tour", venue: "Grey Eagle" },
  { date: "2027-04-04", artists: ["Ruby Waters"], tour: "Suppre$$ions Tour", venue: "The Palace Theatre" },
  { date: "2027-04-15", artists: ["A Perfect Circle"], support: ["Puscifer"], venue: "Saddledome" },
  { date: "2027-09-29", artists: ["Matchbox Twenty"], tour: "30", venue: "Scotia Place" },
];

/** Every show attended. Order does not matter; the page sorts by date. */
export const SEEN: Show[] = [
  { date: "2026-12-12", artists: ["RUSH"], tour: "Fifty Something", venue: "Rogers Place", city: "Edmonton" },
  { date: "2026-11-28", artists: ["GWAR"], venue: "MacEwan Hall" },
  { date: "2026-09-17", artists: ["Foo Fighters"], support: ["Queens of the Stone Age"], venue: "Commonwealth Stadium", city: "Edmonton" },
  { date: "2026-08-18", artists: ["Coheed and Cambria"], venue: "The Palace Theatre" },
  { date: "2026-06-26", artists: ["St. Paul & The Broken Bones"], venue: "Spruce Meadows" },
  { date: "2026-03-03", artists: ["Silversun Pickups"], tour: "Tenterhooks Tour", venue: "The Palace Theatre" },
  { date: "2025-09-28", artists: ["Korn"], support: ["Gojira"], venue: "Saddledome" },
  { date: "2025-08-09", artists: ["Mt. Joy"], venue: "Saddledome" },
  { date: "2025-07", artists: ["CAKE", "Ruby Waters"], venue: "Calgary Folk Music Festival" },
  { date: "2025-07-11", artists: ["Lake Street Dive"], venue: "Coca-Cola Stage, Stampede" },
  { date: "2025-06-20", artists: ["Otoboke Beaver", "BB BOMB", "Brain Bent"], venue: "Sled Island" },
  { date: "2025-05-12", artists: ["Rainbow Kitten Surprise"], venue: "Grey Eagle" },
  { date: "2025-02-21", artists: ["Mother Mother"], support: ["Cavetown", "Cannons"], venue: "Saddledome" },
  { date: "2024-10-04", artists: ["Ruby Waters"], venue: "The Palace Theatre" },
  { date: "2024-09-19", artists: ["Kacey Musgraves"], tour: "Deeper Well", venue: "Rogers Arena", city: "Vancouver" },
  { date: "2024-08-15", artists: ["Lamb of God & Mastodon"], venue: "Saddledome" },
  { date: "2024-07", artists: ["The Beaches"], venue: "Coca-Cola Stage, Stampede" },
  { date: "2024-04-01", artists: ["Queens of the Stone Age"], tour: "The End is Nero", venue: "Saddledome" },
  { date: "2023-11-14", artists: ["Royal Blood"], venue: "Queen Elizabeth Theatre", city: "Vancouver" },
  { date: "2023-11-09", artists: ["The Beaches"], tour: "Blame My Ex", venue: "MacEwan Hall" },
  { date: "2023-10-28", artists: ["Tool"], venue: "Saddledome" },
  { date: "2023-08", artists: ["Baroness"], tour: "Sweet Oblivion Tour", venue: "Calgary" },
  { date: "2023-06-30", artists: ["blink-182"], venue: "Saddledome" },
  { date: "2022-04-25", artists: ["Royal Blood"], venue: "MacEwan Hall" },
  { date: "2022-04-24", artists: ["Apocalyptica"], tour: "Cell-0 Tour", venue: "The Palace Theatre", note: "two years after buying the ticket" },
  { date: "2020-02-11", artists: ["The Beaches"], venue: "The Palace Theatre" },
  { date: "2019-10-26", artists: ["Hollerado"], venue: "Commonwealth" },
  { date: "2019-08-09", artists: ["Black Pistol Fire"], venue: "Commonwealth" },
  { date: "2019-05-31", artists: ["Death From Above"], venue: "The Palace Theatre" },
  { date: "2019-03-02", artists: ["Young the Giant"], support: ["Sure Sure"], venue: "MacEwan Hall" },
  { date: "2018-11-09", artists: ["The Glorious Sons"], support: ["The Beaches"], venue: "MacEwan Hall" },
  { date: "2018-11-03", artists: ["Dear Rouge"], venue: "Calgary" },
  { date: "2018-09-12", artists: ["Greta Van Fleet"], venue: "BMO Centre" },
  { date: "2018-06-09", artists: ["Mother Mother"], venue: "The Gateway, SAIT" },
  { date: "2018-05-17", artists: ["Queens of the Stone Age"], support: ["Royal Blood"], venue: "Saddledome" },
  { date: "2018-03-31", artists: ["Video Games Live"], venue: "Southern Jubilee" },
  { date: "2018-02-06", artists: ["Portugal. The Man"], support: ["Hollerado"], venue: "MacEwan Hall" },
  { date: "2018-01-24", artists: ["K.Flay"], venue: "The Palace Theatre" },
  { date: "2018-01-14", artists: ["B'z"], venue: "Saitama Super Arena", city: "Saitama" },
  { date: "2017-11-24", artists: ["Death From Above"], venue: "Grey Eagle" },
  { date: "2017-10-30", artists: ["Tegan and Sara"], tour: "The Con X", venue: "Southern Jubilee" },
  { date: "2017-10-17", artists: ["alt-J"], venue: "Big Four Building" },
  { date: "2017-10-12", artists: ["Arcade Fire"], venue: "Saddledome" },
  { date: "2017-09-09", artists: ["Oh Wonder"], venue: "MacEwan Hall" },
  { date: "2017-07-16", artists: ["July Talk"], venue: "Coca-Cola Stage, Stampede" },
  { date: "2017-07-01", artists: ["Tegan and Sara"], venue: "Canada Day", note: "free show" },
  { date: "2017-03-20", artists: ["Mother Mother"], support: ["K.Flay"], venue: "Southern Jubilee" },
  { date: "2016-10-07", artists: ["Tegan and Sara"], venue: "BMO Centre" },
  { date: "2016-09-02", artists: ["Nero"], venue: "Flames Central" },
  { date: "2016-08-27", artists: ["Fitz & The Tantrums"], venue: "MacEwan Hall" },
  { date: "2016-05-31", artists: ["Oh Wonder"], venue: "Flames Central" },
  { date: "2015-12-09", artists: ["Dragonette"], venue: "Marquee Beer Market" },
  { date: "2014-06-24", artists: ["John Legend"], venue: "Southern Jubilee" },
  { date: "2013-02-04", artists: ["Muse"], tour: "The 2nd Law Tour", venue: "Saddledome" },
  { date: "2011-12-27", artists: ["Avicii"], venue: "Big Four Building" },
  { date: "2011-08-18", artists: ["Taylor Swift"], venue: "Rexall Place", city: "Edmonton" },
];

/** Bought a ticket, never saw the show. */
export const MISSED: string[] = [
  "Rage Against the Machine, Saddledome, May 2020, cancelled",
  "The Beaches, MacEwan Hall, Feb 2022, cancelled",
  "L'Impératrice, Malkin Bowl Vancouver, Sep 2024, cancelled",
  "The Beaches, Grey Eagle, Oct 2025, missed it sick",
];

/** Not derivable from the list above. */
export const TICKET_VENDORS = { total: 11, defunct: 5 };
