// FIKTÍV ÜGYAKTA — OKTATÁSI CÉLÚ DEMONSTRÁCIÓ
// -----------------------------------------------------------------------
// Kőrisváros, minden szereplő, szervezet, dokumentum, dátum és összeg
// ezen a felületen KITALÁLT. A történet szemlélteti, hogyan állna össze
// egy ügyakta a szervezet módszertana szerint — de nem vonatkozik valós
// önkormányzatra, szervezetre, személyre vagy ügyre, és nem állít vagy
// bizonyít korrupciót, jogsértést vagy bűnösséget.

export type EntityKind = "institution" | "company" | "person" | "document";

interface BaseEntity {
  id: string;
  kind: EntityKind;
  label: string;
  sublabel?: string;
  note?: string;
  x: number;
  y: number;
}

export interface CaseDocument extends BaseEntity {
  kind: "document";
  docType: string;
  date: string;
  issuer: string;
  amountHUF?: number | null;
}

export interface CaseCompany extends BaseEntity {
  kind: "company";
}

export interface CasePerson extends BaseEntity {
  kind: "person";
  role: string;
}

export interface CaseInstitution extends BaseEntity {
  kind: "institution";
}

export type CaseEntity = CaseDocument | CaseCompany | CasePerson | CaseInstitution;

export interface CaseEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  kind:
    | "tulajdonosi"
    | "vezetői"
    | "szerződéses"
    | "finanszírozási"
    | "döntéshozói"
    | "dokumentumban"
    | "hatósági"
    | "időbeli"
    | "forráshivatkozás"
    | "vitatott";
}

// ---------------------------------------------------------------------
// Entitások
// ---------------------------------------------------------------------

export const caseEntities: CaseEntity[] = [
  {
    id: "inst-onkormanyzat",
    kind: "institution",
    label: "Kőrisváros Önkormányzata (fiktív)",
    sublabel: "Szerződő és tulajdonosi jogokat gyakorló intézmény",
    x: 0,
    y: 80,
  },
  {
    id: "inst-belso-ellenorzes",
    kind: "institution",
    label: "Belső Ellenőrzési Iroda (fiktív)",
    sublabel: "Önkormányzati belső ellenőrző szerv",
    x: 0,
    y: 340,
  },
  {
    id: "inst-felugyelet",
    kind: "institution",
    label: "Nyilvánossági Felügyeleti Testület (fiktív)",
    sublabel: "Közérdekű adatigénylési felülvizsgálati fórum",
    x: 0,
    y: 560,
  },

  {
    id: "person-bizottsagi-elnok",
    kind: "person",
    role: "Fiktív gazdasági bizottsági elnök",
    label: "Fiktív bizottsági elnök (K. Elnök)",
    x: 300,
    y: 200,
    note: "A 2021-es szerződésmódosítást jóváhagyó bizottsági ülésen elnökölt.",
  },
  {
    id: "person-uzlettars",
    kind: "person",
    role: "Társtulajdonos, korábbi üzlettárs",
    label: "Fiktív társtulajdonos (T. Társ)",
    x: 300,
    y: 420,
  },

  {
    id: "company-uzemelteto",
    kind: "company",
    label: "Piactér Üzemeltető Kft. (fiktív)",
    sublabel: "Az üzemeltetési szerződés jogosultja",
    x: 600,
    y: 300,
  },

  {
    id: "doc-szerzodes-2019",
    kind: "document",
    docType: "Üzemeltetési szerződés",
    label: "Piaccsarnok üzemeltetési szerződés",
    date: "2019-04-11",
    issuer: "Kőrisváros Önkormányzata",
    amountHUF: 4_200_000,
    x: 900,
    y: 0,
  },
  {
    id: "doc-versenyezt-hiany",
    kind: "document",
    docType: "Nyitott kérdés — hiányzó dokumentum",
    label: "Versenyeztetési dokumentáció (nem került elő)",
    date: "2019",
    issuer: "—",
    amountHUF: null,
    x: 900,
    y: 130,
    note: "A leltárban eddig nem található versenyeztetési vagy pályázati dokumentáció a 2019-es szerződéskötéshez.",
  },
  {
    id: "doc-jegyzokonyv-2021",
    kind: "document",
    docType: "Testületi jegyzőkönyv",
    label: "Gazdasági bizottsági jegyzőkönyv — díjmódosítás jóváhagyása",
    date: "2021-06-08",
    issuer: "Kőrisváros Önkormányzata, Gazdasági Bizottság",
    amountHUF: null,
    x: 900,
    y: 260,
  },
  {
    id: "doc-mod-2021",
    kind: "document",
    docType: "Szerződésmódosítás",
    label: "Üzemeltetési szerződés módosítása — bérleti díj csökkentése",
    date: "2021-06-22",
    issuer: "Kőrisváros Önkormányzata",
    amountHUF: 2_100_000,
    x: 900,
    y: 390,
    note: "Az éves bérleti díj 4 200 000 Ft-ról 2 100 000 Ft-ra csökkent.",
  },
  {
    id: "doc-adatigenyles-2022",
    kind: "document",
    docType: "Közérdekű adatigénylés",
    label: "Közérdekű adatigénylés a díjcsökkentés indoklásáról",
    date: "2022-02-14",
    issuer: "Magánszemély kérelmező (fiktív)",
    amountHUF: null,
    x: 900,
    y: 520,
  },
  {
    id: "doc-elutasitas-2022",
    kind: "document",
    docType: "Elutasító válasz",
    label: "Az adatigénylést elutasító önkormányzati válasz",
    date: "2022-03-01",
    issuer: "Kőrisváros Önkormányzata",
    amountHUF: null,
    x: 1200,
    y: 520,
  },
  {
    id: "doc-felugyelet-2023",
    kind: "document",
    docType: "Felügyeleti határozat",
    label: "Felügyeleti határozat — részleges hozzáférést elrendelő döntés",
    date: "2023-01-19",
    issuer: "Nyilvánossági Felügyeleti Testület (fiktív)",
    amountHUF: null,
    x: 1500,
    y: 520,
  },
  {
    id: "doc-belso-jelentes-2023",
    kind: "document",
    docType: "Belső ellenőrzési jelentés",
    label: "Belső ellenőrzési jelentés a díjmódosításról",
    date: "2023-05-30",
    issuer: "Belső Ellenőrzési Iroda (fiktív)",
    amountHUF: null,
    x: 1200,
    y: 260,
    note: "Megállapítás: „jogszabálysértés nem állapítható meg, de eljárásrendi hiányosság azonosítható.”",
  },
  {
    id: "doc-cegkivonat",
    kind: "document",
    docType: "Cégkivonat és tulajdonosi nyilatkozat",
    label: "Cégkivonat — Piactér Üzemeltető Kft.",
    date: "2023-06-02",
    issuer: "Cégnyilvántartás (fiktív kivonat)",
    amountHUF: null,
    x: 900,
    y: 650,
  },
  {
    id: "doc-erintetti-2024",
    kind: "document",
    docType: "Érintetti nyilatkozat",
    label: "A Piactér Üzemeltető Kft. ügyvezetőjének nyilatkozata",
    date: "2024-02-09",
    issuer: "Piactér Üzemeltető Kft. (fiktív)",
    amountHUF: null,
    x: 1200,
    y: 390,
    note: "Az ügyvezető szerint a díjcsökkentést piaci összehasonlító elemzés indokolta.",
  },
];

// ---------------------------------------------------------------------
// Kapcsolati élek — a brief 8.5. pontja szerinti kapcsolattípusokkal
// ---------------------------------------------------------------------

export const caseEdges: CaseEdge[] = [
  { id: "e1", source: "inst-onkormanyzat", target: "doc-szerzodes-2019", label: "megkötötte", kind: "szerződéses" },
  { id: "e2", source: "company-uzemelteto", target: "doc-szerzodes-2019", label: "szerződéses kapcsolat", kind: "szerződéses" },
  { id: "e3", source: "doc-szerzodes-2019", target: "doc-versenyezt-hiany", label: "vitatott kapcsolat", kind: "vitatott" },
  { id: "e4", source: "doc-szerzodes-2019", target: "doc-mod-2021", label: "időbeli kapcsolat", kind: "időbeli" },
  { id: "e5", source: "person-bizottsagi-elnok", target: "doc-jegyzokonyv-2021", label: "döntéshozói kapcsolat", kind: "döntéshozói" },
  { id: "e6", source: "doc-jegyzokonyv-2021", target: "doc-mod-2021", label: "jóváhagyta", kind: "dokumentumban" },
  { id: "e7", source: "company-uzemelteto", target: "doc-mod-2021", label: "szerződéses kapcsolat", kind: "szerződéses" },
  { id: "e8", source: "person-uzlettars", target: "company-uzemelteto", label: "tulajdonosi kapcsolat", kind: "tulajdonosi" },
  { id: "e9", source: "person-uzlettars", target: "doc-cegkivonat", label: "dokumentumban való szereplés", kind: "dokumentumban" },
  { id: "e10", source: "person-bizottsagi-elnok", target: "person-uzlettars", label: "vitatott — korábbi üzleti kapcsolat", kind: "vitatott" },
  { id: "e11", source: "doc-adatigenyles-2022", target: "doc-elutasitas-2022", label: "időbeli kapcsolat", kind: "időbeli" },
  { id: "e12", source: "doc-elutasitas-2022", target: "doc-felugyelet-2023", label: "hatósági eljárási kapcsolat", kind: "hatósági" },
  { id: "e13", source: "inst-felugyelet", target: "doc-felugyelet-2023", label: "hatósági eljárási kapcsolat", kind: "hatósági" },
  { id: "e14", source: "inst-belso-ellenorzes", target: "doc-belso-jelentes-2023", label: "hatósági eljárási kapcsolat", kind: "hatósági" },
  { id: "e15", source: "doc-belso-jelentes-2023", target: "doc-mod-2021", label: "forráshivatkozás", kind: "forráshivatkozás" },
  { id: "e16", source: "company-uzemelteto", target: "doc-erintetti-2024", label: "dokumentumban való szereplés", kind: "dokumentumban" },
  { id: "e17", source: "doc-erintetti-2024", target: "doc-mod-2021", label: "forráshivatkozás", kind: "forráshivatkozás" },
  { id: "e18", source: "doc-felugyelet-2023", target: "doc-adatigenyles-2022", label: "forráshivatkozás", kind: "forráshivatkozás" },
];

// ---------------------------------------------------------------------
// Idővonal
// ---------------------------------------------------------------------

export type TimelineCategory =
  | "szerződés"
  | "döntés"
  | "közbeszerzés"
  | "hatósági eljárás"
  | "dokumentum keletkezése"
  | "érintetti válasz"
  | "publikáció";

export interface TimelineEvent {
  id: string;
  date: string;
  category: TimelineCategory;
  title: string;
  description: string;
  sourceEntityId: string;
  certainty: "dokumentált tény" | "hatósági megállapítás" | "érintetti állítás" | "nyitott kérdés";
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: "t1",
    date: "2019-04-11",
    category: "szerződés",
    title: "Üzemeltetési szerződés megkötése",
    description: "Az önkormányzat 4 200 000 Ft éves bérleti díj mellett üzemeltetési szerződést köt a Piactér Üzemeltető Kft.-vel.",
    sourceEntityId: "doc-szerzodes-2019",
    certainty: "dokumentált tény",
  },
  {
    id: "t2",
    date: "2019",
    category: "közbeszerzés",
    title: "Versenyeztetési dokumentáció nem azonosítható",
    description: "A leltárban eddig nem került elő a szerződéskötést megelőző versenyeztetési vagy pályázati eljárás dokumentációja.",
    sourceEntityId: "doc-versenyezt-hiany",
    certainty: "nyitott kérdés",
  },
  {
    id: "t3",
    date: "2021-06-08",
    category: "döntés",
    title: "Bizottsági jóváhagyás",
    description: "A Gazdasági Bizottság — a fiktív bizottsági elnök vezetésével — jóváhagyja a bérleti díj csökkentését.",
    sourceEntityId: "doc-jegyzokonyv-2021",
    certainty: "dokumentált tény",
  },
  {
    id: "t4",
    date: "2021-06-22",
    category: "szerződés",
    title: "Szerződésmódosítás hatályba lép",
    description: "Az éves bérleti díj 2 100 000 Ft-ra csökken.",
    sourceEntityId: "doc-mod-2021",
    certainty: "dokumentált tény",
  },
  {
    id: "t5",
    date: "2022-02-14",
    category: "dokumentum keletkezése",
    title: "Közérdekű adatigénylés",
    description: "Magánszemély kérelmező a díjcsökkentés indoklásának dokumentumait kéri.",
    sourceEntityId: "doc-adatigenyles-2022",
    certainty: "dokumentált tény",
  },
  {
    id: "t6",
    date: "2022-03-01",
    category: "hatósági eljárás",
    title: "Az adatigénylés elutasítása",
    description: "Az önkormányzat üzleti titokra hivatkozva elutasítja a kérelmet.",
    sourceEntityId: "doc-elutasitas-2022",
    certainty: "dokumentált tény",
  },
  {
    id: "t7",
    date: "2023-01-19",
    category: "hatósági eljárás",
    title: "Felügyeleti határozat",
    description: "A Nyilvánossági Felügyeleti Testület részleges adatkiadást rendel el.",
    sourceEntityId: "doc-felugyelet-2023",
    certainty: "hatósági megállapítás",
  },
  {
    id: "t8",
    date: "2023-05-30",
    category: "hatósági eljárás",
    title: "Belső ellenőrzési jelentés lezárása",
    description: "„Jogszabálysértés nem állapítható meg, de eljárásrendi hiányosság azonosítható.”",
    sourceEntityId: "doc-belso-jelentes-2023",
    certainty: "hatósági megállapítás",
  },
  {
    id: "t9",
    date: "2024-02-09",
    category: "érintetti válasz",
    title: "Az üzemeltető nyilatkozata",
    description: "Az ügyvezető szerint piaci összehasonlító elemzés indokolta a díjcsökkentést.",
    sourceEntityId: "doc-erintetti-2024",
    certainty: "érintetti állítás",
  },
];

// ---------------------------------------------------------------------
// Állítás–forrás mátrix
// ---------------------------------------------------------------------

export type ClaimType =
  | "dokumentált tény"
  | "hivatalos megállapítás"
  | "hatósági eljárási tény"
  | "érintetti állítás"
  | "sajtóban megjelent állítás"
  | "AI által jelzett összefüggés"
  | "elemzői következtetés"
  | "nem igazolt állítás"
  | "vitatott állítás";

export interface Claim {
  id: string;
  statement: string;
  type: ClaimType;
  sourceEntityId: string | null;
  sourceSection?: string;
  issuer: string;
  date: string;
  sourceKind: "elsődleges dokumentum" | "hatósági dokumentum" | "érintetti nyilatkozat" | "AI-elemzés" | "nincs forrás";
  status: "ellenőrzött" | "ellenőrzés alatt" | "nem igazolható";
  identifiedBy: "ember" | "AI, emberi jóváhagyással";
  legalNote: string;
  affectedResponse: string | null;
}

export const claims: Claim[] = [
  {
    id: "c1",
    statement: "2019-ben a piaccsarnok üzemeltetési jogát pályáztatás vagy versenyeztetés dokumentált nyoma nélkül, közvetlen szerződéssel adta ki az önkormányzat.",
    type: "nem igazolt állítás",
    sourceEntityId: "doc-versenyezt-hiany",
    issuer: "—",
    date: "2019",
    sourceKind: "nincs forrás",
    status: "nem igazolható",
    identifiedBy: "ember",
    legalNote: "Hiány önmagában nem bizonyítja a versenyeztetés elmaradását — további adatigénylés szükséges.",
    affectedResponse: null,
  },
  {
    id: "c2",
    statement: "A 2019-es szerződésben rögzített éves bérleti díj 4 200 000 Ft volt.",
    type: "dokumentált tény",
    sourceEntityId: "doc-szerzodes-2019",
    sourceSection: "3. pont",
    issuer: "Kőrisváros Önkormányzata",
    date: "2019-04-11",
    sourceKind: "elsődleges dokumentum",
    status: "ellenőrzött",
    identifiedBy: "AI, emberi jóváhagyással",
    legalNote: "Nincs jogi aggály.",
    affectedResponse: null,
  },
  {
    id: "c3",
    statement: "2021-ben a bérleti díjat 2 100 000 Ft-ra csökkentették, az eredeti összeg felére.",
    type: "dokumentált tény",
    sourceEntityId: "doc-mod-2021",
    sourceSection: "1. pont",
    issuer: "Kőrisváros Önkormányzata",
    date: "2021-06-22",
    sourceKind: "elsődleges dokumentum",
    status: "ellenőrzött",
    identifiedBy: "AI, emberi jóváhagyással",
    legalNote: "Nincs jogi aggály.",
    affectedResponse: null,
  },
  {
    id: "c4",
    statement: "A szerződésmódosítást a Gazdasági Bizottság hagyta jóvá, a fiktív bizottsági elnök vezetésével.",
    type: "dokumentált tény",
    sourceEntityId: "doc-jegyzokonyv-2021",
    sourceSection: "2. napirendi pont",
    issuer: "Kőrisváros Önkormányzata, Gazdasági Bizottság",
    date: "2021-06-08",
    sourceKind: "elsődleges dokumentum",
    status: "ellenőrzött",
    identifiedBy: "ember",
    legalNote: "Nincs jogi aggály.",
    affectedResponse: null,
  },
  {
    id: "c5",
    statement: "A fiktív társtulajdonos 2020 óta társtulajdonosa a Piactér Üzemeltető Kft.-nek.",
    type: "dokumentált tény",
    sourceEntityId: "doc-cegkivonat",
    issuer: "Cégnyilvántartás (fiktív kivonat)",
    date: "2023-06-02",
    sourceKind: "elsődleges dokumentum",
    status: "ellenőrzött",
    identifiedBy: "AI, emberi jóváhagyással",
    legalNote: "Nyilvános cégnyilvántartási adat, közérdekű célból megjeleníthető.",
    affectedResponse: null,
  },
  {
    id: "c6",
    statement: "A fiktív társtulajdonos és a fiktív bizottsági elnök korábban üzlettársak voltak egy, a jelen ügyben nem érintett vállalkozásban.",
    type: "AI által jelzett összefüggés",
    sourceEntityId: "person-uzlettars",
    issuer: "Több, egymástól független nyilvános forrás összevetése",
    date: "2023",
    sourceKind: "AI-elemzés",
    status: "ellenőrzés alatt",
    identifiedBy: "AI, emberi jóváhagyással",
    legalNote: "Az összefüggés önmagában nem jogsértés jele; összeférhetetlenségi szempontból ellenőrzendő.",
    affectedResponse: null,
  },
  {
    id: "c7",
    statement: "A Belső Ellenőrzési Iroda szerint a díjcsökkentés indoklása nem volt kellően dokumentált, jogszabálysértést azonban nem állapított meg.",
    type: "hivatalos megállapítás",
    sourceEntityId: "doc-belso-jelentes-2023",
    sourceSection: "Összegzés",
    issuer: "Belső Ellenőrzési Iroda (fiktív)",
    date: "2023-05-30",
    sourceKind: "hatósági dokumentum",
    status: "ellenőrzött",
    identifiedBy: "ember",
    legalNote: "Jogerős hatósági vagy bírósági megállapítás korrupcióról nem történt; ez kizárólag belső ellenőrzési megállapítás.",
    affectedResponse: null,
  },
  {
    id: "c8",
    statement: "A Piactér Üzemeltető Kft. ügyvezetője szerint a díjcsökkentést piaci összehasonlító elemzés alapozta meg.",
    type: "érintetti állítás",
    sourceEntityId: "doc-erintetti-2024",
    issuer: "Piactér Üzemeltető Kft. (fiktív)",
    date: "2024-02-09",
    sourceKind: "érintetti nyilatkozat",
    status: "ellenőrzött",
    identifiedBy: "ember",
    legalNote: "Az érintett nyilatkozata megkeresésre érkezett, teljes terjedelmében rögzítve.",
    affectedResponse: "Az ügyvezető nyilatkozata a Kapcsolódó érintetti válaszok szakaszban teljes terjedelmében elérhető.",
  },
  {
    id: "c9",
    statement: "Nincs dokumentált nyoma annak, hogy a díjcsökkentés előtt ténylegesen készült-e piaci összehasonlító elemzés.",
    type: "nem igazolt állítás",
    sourceEntityId: null,
    issuer: "—",
    date: "2024",
    sourceKind: "nincs forrás",
    status: "nem igazolható",
    identifiedBy: "ember",
    legalNote: "Nyitott kérdés — további adatigénylés indokolt az önkormányzat és az üzemeltető felé egyaránt.",
    affectedResponse: null,
  },
  {
    id: "c10",
    statement: "A Nyilvánossági Felügyeleti Testület szerint az eredeti elutasítás jogalapja nem volt kellően megalapozott, ezért részleges adatkiadást rendelt el.",
    type: "hatósági eljárási tény",
    sourceEntityId: "doc-felugyelet-2023",
    issuer: "Nyilvánossági Felügyeleti Testület (fiktív)",
    date: "2023-01-19",
    sourceKind: "hatósági dokumentum",
    status: "ellenőrzött",
    identifiedBy: "ember",
    legalNote: "Eljárási tény, nem érdemi korrupciós megállapítás.",
    affectedResponse: null,
  },
];

// ---------------------------------------------------------------------
// Nyitott kérdések
// ---------------------------------------------------------------------

export const openQuestions: string[] = [
  "Történt-e versenyeztetés vagy pályáztatás a 2019-es üzemeltetési szerződés megkötése előtt?",
  "Készült-e ténylegesen piaci összehasonlító elemzés a 2021-es díjcsökkentés megalapozására, és ha igen, hozzáférhető-e?",
  "Milyen jellegű volt a fiktív bizottsági elnök és a fiktív társtulajdonos korábbi üzleti kapcsolata, és bejelentették-e azt összeférhetetlenségi nyilatkozatban?",
  "Van-e a Belső Ellenőrzési Iroda jelentésén túl más, részletesebb szakértői vagy könyvvizsgálói értékelés a díjcsökkentésről?",
];

// ---------------------------------------------------------------------
// Pénzügyi összesítés
// ---------------------------------------------------------------------

export const financialSummary = {
  originalAnnualFeeHUF: 4_200_000,
  revisedAnnualFeeHUF: 2_100_000,
  annualDifferenceHUF: 2_100_000,
  periodCoveredYears: 3,
  cumulativeDifferenceEstimateHUF: 6_300_000,
  note: "A becslés a szerződésmódosítás óta eltelt időszakra vonatkozik, kizárólag a dokumentált díjkülönbözet alapján — nem tartalmaz minősítést arra vonatkozóan, hogy a csökkentés indokolt volt-e.",
};

// ---------------------------------------------------------------------
// AI-jelzés (flag) folyamat — egy konkrét, bemutatott példa
// ---------------------------------------------------------------------

export type FlagStatus =
  | "megerősített dokumentumeltérés"
  | "téves AI-jelzés"
  | "további forrás szükséges"
  | "eltérő dokumentumverzió"
  | "formai eltérés, érdemi különbség nélkül"
  | "emberi értelmezést igényel"
  | "publikálható kockázati körülmény"
  | "nem publikálható"
  | "jogi ellenőrzés alatt";

export const flagStatusDescriptions: Record<FlagStatus, string> = {
  "megerősített dokumentumeltérés": "A dokumentumok közötti eltérés emberi ellenőrzés után is fennáll, magyarázat nélkül.",
  "téves AI-jelzés": "Az ellenőrzés során kiderült, hogy a rendszer tévesen azonosított összefüggést.",
  "további forrás szükséges": "A rendelkezésre álló dokumentumok nem elegendők a jelzés lezárásához.",
  "eltérő dokumentumverzió": "Az eltérés két, egymást felváltó dokumentumverzió közötti különbségből adódik, nem tartalmi problémából.",
  "formai eltérés, érdemi különbség nélkül": "Az eltérés formai (pl. kerekítés, elnevezés), érdemi jelentősége nincs.",
  "emberi értelmezést igényel": "A jelzés szakmai mérlegelést igényel, amely nem dönthető el pusztán a dokumentumok összevetésével.",
  "publikálható kockázati körülmény": "A jogi és tényellenőrzés jóváhagyta a nyilvános megjelenítést, forrással alátámasztva.",
  "nem publikálható": "A jogi ellenőr vétója vagy elégtelen forrás miatt a jelzés nem kerülhet nyilvánosságra.",
  "jogi ellenőrzés alatt": "A jelzés jelenleg jogi és adatvédelmi felülvizsgálat alatt áll.",
};

export const flagExample = {
  id: "flag-koris-001",
  title: "Ismétlődő szereplői kapcsolat — összeférhetetlenségi kockázat",
  detectedSteps: [
    "Az AI a cégkivonatban és a testületi jegyzőkönyvben egyaránt azonosítja a fiktív társtulajdonos nevét, illetve egy vele korábban üzleti kapcsolatban álló személy szerepét a döntéshozatalban.",
    "A rendszer a két dokumentum közötti kapcsolatot borostyánszínű jelzéssel («⚠ emberi ellenőrzés szükséges») látja el.",
    "Megjelenik az AI technikai indoklása: „Azonos névvel és céggel azonosított szereplő két, egymástól független dokumentumban — döntéshozói és tulajdonosi szerepben egyaránt.”",
    "A jelzés státusza automatikusan „emberi értelmezést igényel” lesz.",
    "A jogi és tényellenőrző munkatárs megvizsgálja az elsődleges dokumentumokat, és nyilvános cégtörténeti adatokkal veti össze az állítást.",
    "Az ellenőrzés megerősíti az összefüggés dokumentált alapját, de nem tesz jogi minősítést — a jelzés „publikálható kockázati körülmény” státuszba kerül, nyitott kérdésként feltüntetve.",
  ],
  currentStatus: "publikálható kockázati körülmény" as FlagStatus,
  requiredDisclaimer:
    "Az AI-jelzés nem bizonyíték, nem bűnösségi megállapítás és nem jogi minősítés.",
};

// ---------------------------------------------------------------------
// Érintetti válaszok
// ---------------------------------------------------------------------

export interface AffectedResponse {
  id: string;
  respondent: string;
  contactedOn: string;
  questionsAsked: string;
  responseReceivedOn: string | null;
  responseText: string | null;
  disputedClaims: string[];
  editorialNote: string;
}

export const affectedResponses: AffectedResponse[] = [
  {
    id: "resp-1",
    respondent: "Piactér Üzemeltető Kft. — ügyvezető (fiktív)",
    contactedOn: "2024-01-15",
    questionsAsked:
      "Milyen szakmai indoklás alapozta meg a 2021-es bérleti díj csökkentését? Készült-e írásos piaci összehasonlító elemzés?",
    responseReceivedOn: "2024-02-09",
    responseText:
      "„A díjcsökkentést a piaccsarnok kihasználtságának átmeneti visszaesése és a környező ingatlanpiaci árak összevetése indokolta. A döntés az önkormányzattal egyeztetve, szabályosan zajlott.” (fiktív, szerkesztett idézet)",
    disputedClaims: ["c9"],
    editorialNote:
      "Az írásos elemzés dokumentuma a válasz beérkezéséig nem került csatolásra; ez a nyitott kérdések között szerepel.",
  },
  {
    id: "resp-2",
    respondent: "Kőrisváros Önkormányzata — sajtóosztály (fiktív)",
    contactedOn: "2024-01-15",
    questionsAsked:
      "Történt-e versenyeztetés a 2019-es szerződéskötés előtt? Milyen dokumentum támasztja ezt alá?",
    responseReceivedOn: null,
    responseText: null,
    disputedClaims: [],
    editorialNote:
      "A megkeresésre a szerkesztési határidőig nem érkezett válasz. Ez a tény — nem pedig bűnösség — kerül feltüntetésre.",
  },
];

// ---------------------------------------------------------------------
// Változásnapló
// ---------------------------------------------------------------------

export interface ChangelogEntry {
  id: string;
  date: string;
  description: string;
  author: string;
}

export const changelog: ChangelogEntry[] = [
  {
    id: "log-1",
    date: "2023-11-02",
    description: "Ügyakta létrehozása a kezdeti dokumentumleltár alapján.",
    author: "Dokumentumelemző",
  },
  {
    id: "log-2",
    date: "2024-01-15",
    description: "Érintetti megkeresések kiküldése (önkormányzat, üzemeltető).",
    author: "Jogi és tényellenőrző",
  },
  {
    id: "log-3",
    date: "2024-02-09",
    description: "Az üzemeltető válaszának beépítése, nyitott kérdés frissítése.",
    author: "Jogi és tényellenőrző",
  },
  {
    id: "log-4",
    date: "2024-03-01",
    description: "Az önkormányzati válasz hiányának feltüntetése; státusz frissítve.",
    author: "Projektvezető",
  },
];

// ---------------------------------------------------------------------
// Kiegészítő, ügyhöz még nem kötött archívumtételek — a forrásarchívum
// szélesebb, feldolgozás alatt álló állományát szemléltetik. Fiktívek.
// ---------------------------------------------------------------------

export interface ArchiveOnlyDocument {
  id: string;
  title: string;
  docType: string;
  date: string;
  issuer: string;
  topic: string;
  status: "feldolgozott" | "OCR alatt" | "leltározott, feldolgozásra vár";
  personalDataStatus: "nincs érzékeny adat" | "adatvédelmi ellenőrzés alatt" | "kitakart";
}

export const archiveOnlyDocuments: ArchiveOnlyDocument[] = [
  {
    id: "arch-1",
    title: "Sportcsarnok-üzemeltetési koncessziós pályázat (fiktív, más ügy)",
    docType: "Pályázati dokumentáció",
    date: "2022-09-01",
    issuer: "Kőrisváros Önkormányzata",
    topic: "Sportlétesítmény",
    status: "feldolgozott",
    personalDataStatus: "nincs érzékeny adat",
  },
  {
    id: "arch-2",
    title: "Belterületi útfelújítási program — teljesítésigazolások (fiktív)",
    docType: "Teljesítésigazolás",
    date: "2021-11-20",
    issuer: "Kőrisváros Önkormányzata",
    topic: "Útfelújítás",
    status: "OCR alatt",
    personalDataStatus: "adatvédelmi ellenőrzés alatt",
  },
  {
    id: "arch-3",
    title: "Civil szervezeti támogatási keret elszámolása (fiktív)",
    docType: "Elszámolási dokumentáció",
    date: "2023-03-14",
    issuer: "Kőrisváros Önkormányzata",
    topic: "Civil támogatás",
    status: "leltározott, feldolgozásra vár",
    personalDataStatus: "kitakart",
  },
  {
    id: "arch-4",
    title: "Önkormányzati ingatlanértékesítési szakvélemény (fiktív)",
    docType: "Szakértői vélemény",
    date: "2020-08-05",
    issuer: "Külső ingatlanszakértő (fiktív)",
    topic: "Ingatlanértékesítés",
    status: "feldolgozott",
    personalDataStatus: "nincs érzékeny adat",
  },
];

export function getEntityById(id: string): CaseEntity | undefined {
  return caseEntities.find((e) => e.id === id);
}

export function formatHUF(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return "Nincs megadva";
  return new Intl.NumberFormat("hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(amount);
}
