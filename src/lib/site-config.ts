export const siteConfig = {
  name: "AI Tényfeltáró Archívum",
  shortName: "Tényfeltáró Archívum",
  tagline: "Dokumentumokból összefüggések. Forrásokból ellenőrizhető történetek.",
  description:
    "Az AI Tényfeltáró Archívum mesterséges intelligenciával támogatott civil dokumentumfeldolgozó és ügyarchiváló rendszer. A projekt célja, hogy a nagy mennyiségű, nehezen áttekinthető iratanyagból ellenőrizhető, forrásokkal alátámasztott ügyakták, idővonalak és kapcsolati hálók készüljenek.",
  // Placeholder domain: replace once the organization's production domain is final.
  url: "https://ai-tenyfeltaro-archivum.vercel.app",
  locale: "hu_HU",
  status:
    "A projekt támogatási pályázatának előkészítése folyamatban van az EGT & Norvég Civil Alap Akciópályázat keretében.",
};

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Főoldal", href: "/" },
  { label: "A projektről", href: "/a-projektrol" },
  { label: "Módszertan", href: "/modszertan" },
  { label: "Ügyakta-demó", href: "/ugyakta" },
  { label: "Forrásarchívum", href: "/forrasarchivum" },
  { label: "Etika és jog", href: "/etika-jog-adatvedelem" },
  { label: "Kapcsolódj be", href: "/kapcsolodj-be" },
  { label: "GYIK", href: "/gyik" },
  { label: "Kapcsolat", href: "/kapcsolat" },
];

export const footerLinks = {
  project: [
    { label: "A projektről", href: "/a-projektrol" },
    { label: "Módszertan", href: "/modszertan" },
    { label: "Ügyakta-demó", href: "/ugyakta" },
    { label: "Forrásarchívum", href: "/forrasarchivum" },
    { label: "Etika és jog", href: "/etika-jog-adatvedelem" },
  ],
  participate: [
    { label: "Kapcsolódj be", href: "/kapcsolodj-be" },
    { label: "GYIK", href: "/gyik" },
    { label: "Kapcsolat", href: "/kapcsolat" },
  ],
  legal: [
    { label: "Adatkezelési tájékoztató", href: "/adatkezeles" },
    { label: "Jogi nyilatkozat", href: "/jogi-nyilatkozat" },
    { label: "Sütikezelési tájékoztató", href: "/sutik" },
    { label: "Akadálymentességi nyilatkozat", href: "/akadalymentesseg" },
    { label: "Hibajelzés és helyreigazítás", href: "/hibajelzes" },
  ],
};

// Placeholder organizational data — must be replaced with verified,
// court-registry-accurate information before publication in a live
// grant submission context.
export const orgPlaceholders = {
  legalName: "[A szervezet hivatalos, bírósági nyilvántartás szerinti neve]",
  workingName: "Tiszta Energiával Magyarországért (munkacím, ellenőrzés alatt)",
  address: "[Székhely címe]",
  taxId: "[Adószám]",
  registryNumber: "[Bírósági nyilvántartási szám]",
  contactPersonName: "[Kapcsolattartó neve]",
  contactEmail: "[kapcsolat@szervezeti-domain.hu]",
  techContactEmail: "[hibajelzes@szervezeti-domain.hu]",
  pressContactEmail: "[sajto@szervezeti-domain.hu]",
  projectStart: "[Projektindítás tervezett időpontja]",
  socialLinks: "[Közösségi média elérhetőségek — hamarosan]",
};
