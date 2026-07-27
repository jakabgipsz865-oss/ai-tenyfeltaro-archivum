# AI Tényfeltáró Archívum — projekt weboldal

> Dokumentumokból összefüggések. Forrásokból ellenőrizhető történetek.

Ez a repository az **AI Tényfeltáró Archívum** civil kezdeményezés bemutató- és
demonstrációs weboldalát tartalmazza. A projekt mesterséges intelligenciával támogatott
civil dokumentumfeldolgozó és ügyarchiváló rendszer: a szervezet meglévő
dokumentumvagyonát alakítja ellenőrzött, forrásokkal alátámasztott ügyaktákká,
idővonalakká és kapcsolati hálókká.

**Ez a weboldal önálló projekt, önálló repositoryban.** Nem osztozik kóddal, tartalommal
vagy dizájnnal az **AI KözpénzŐr** projekttel (`ai-kozpenzor` repository) — a két
weboldal technikailag, vizuálisan és tartalmilag is szándékosan elkülönül.

---

## Tartalomjegyzék

1. [A projekt célja](#a-projekt-célja)
2. [Technológiai stack](#technológiai-stack)
3. [Vizuális identitás](#vizuális-identitás)
4. [Telepítés és helyi futtatás](#telepítés-és-helyi-futtatás)
5. [Környezeti változók](#környezeti-változók)
6. [Build és minőségbiztosítás](#build-és-minőségbiztosítás)
7. [Vercel-telepítés](#vercel-telepítés)
8. [Tartalomfrissítés](#tartalomfrissítés)
9. [Tartalmi forrástérkép](#tartalmi-forrástérkép)
10. [Demóadatok szerkezete](#demóadatok-szerkezete)
11. [Valódi ügy hozzáadásának folyamata](#valódi-ügy-hozzáadásának-folyamata)
12. [Placeholderadatok listája](#placeholderadatok-listája)
13. [Ismert korlátok](#ismert-korlátok)

---

## A projekt célja

Az AI Tényfeltáró Archívum weboldala egyszerre:

- bemutatja a projekt célját és a dokumentumfeldolgozási módszertant (16 lépés),
- szemlélteti egy teljes ügyakta felépítését: dokumentumjegyzék, idővonal, kapcsolati
  gráf, állítás–forrás mátrix, pénzügyi összesítés, nyitott kérdések, AI-jelzés
  folyamat, érintetti válaszok, változásnapló,
- világosan elkülöníti a tényt, a hatósági megállapítást, az érintetti állítást és az
  AI-jelzést,
- **kizárólag fiktív, teljes egészében kitalált demóadatokat** használ — nem vonatkozik
  valós önkormányzatra, szervezetre, személyre vagy ügyre,
- alkalmas arra, hogy a pályázati anyagból rá lehessen hivatkozni.

## Technológiai stack

| Réteg | Választás | Indoklás |
|---|---|---|
| Keretrendszer | Next.js 16 (App Router) | Statikus renderelés, Vercel-natív |
| Nyelv | TypeScript (strict) | Típusbiztonság, karbantarthatóság |
| Stílus | Tailwind CSS v4 | Gyors, konzisztens, kis bundle méret |
| Fontok | `next/font` (Source Serif 4, Public Sans, IBM Plex Mono) | Önhosztolt, nincs futásidejű külső betöltés |
| Interaktív gráf | `@xyflow/react` (React Flow) | A kapcsolati gráfhoz: nagyítás/mozgatás/kattintás, szűrés |
| Hosting | Vercel | Zero-config Next.js support |

## Vizuális identitás

A dizájn tudatosan **eltér** az AI KözpénzŐr civic-tech türkiz/sötétkék rendszerétől —
digitális dosszié / oknyomozói archívum karaktert idéz:

- **Alapszín:** meleg elefántcsont/törtfehér háttér (`#faf6ee`), grafitszürke szöveg.
- **Kiemelés:** mély bordó/téglavörös (`#7a2331`) elsődleges akcens, visszafogott
  réz/okker (`#a15a25`) másodlagos akcens.
- **Semleges források:** hideg szürkéskék (`#52657a`) forrásinformációknál.
- **Státuszszínek:** zöld kizárólag ellenőrzött státusznál, borostyán az ellenőrzés
  alatt álló tartalomnál.
- **Tipográfia:** komoly, szerkesztőségi serif (Source Serif 4) a címekhez; jól
  olvasható sans-serif (Public Sans) a törzsszöveghez; monospace (IBM Plex Mono) a
  dokumentumazonosítókhoz, dátumokhoz és metaadatokhoz.

## Telepítés és helyi futtatás

Előfeltétel: Node.js 20+ és npm.

```bash
npm install
npm run dev
```

A fejlesztői szerver alapértelmezetten a `http://localhost:3000` címen érhető el.

## Környezeti változók

Lásd a [`.env.example`](./.env.example) fájlt. Összefoglalva:

| Változó | Kötelező? | Kliens/Szerver | Cél |
|---|---|---|---|
| `CONTACT_FORM_WEBHOOK_URL` | Opcionális | Csak szerveroldali | A `/kapcsolodj-be` űrlap valódi kézbesítéséhez |
| `NEXT_PUBLIC_SITE_URL` | Opcionális | Kliens is | A végleges domain, ha eltér a `*.vercel.app` címtől |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | Opcionális | Kliens is | Előkészítve egy jövőbeli, privacy-friendly integrációhoz |

Fejlesztési környezetben egyik változó sem kötelező — az oldal ezek nélkül is teljes
funkcionalitással fut, az űrlap pedig a "nem elérhető" tisztességes állapotot mutatja.
Production/Preview környezetben a valódi értékeket kizárólag a Vercel projekt
*Settings → Environment Variables* felületén add meg, sosem a repositoryban.

## Build és minőségbiztosítás

```bash
npm run lint       # ESLint
npx tsc --noEmit    # TypeScript típusellenőrzés
npm run build       # Production build
npm run start       # Production build helyi kiszolgálása
```

A fejlesztés végén lefutott, **hiba nélküli** ellenőrzések:

- ✅ `npx tsc --noEmit` — nincs típushiba
- ✅ `npm run lint` — nincs ESLint hiba
- ✅ `npm run build` — sikeres production build, mind a 14 tartalmi oldal statikusan
  előrenderelve (`○`), az `/api/kapcsolodj-be` és `/opengraph-image` szükségszerűen
  dinamikus (`ƒ`)
- ✅ Automatizált **axe-core** akadálymentességi vizsgálat (WCAG 2.1/2.2 A + AA) mind a
  14 tartalmi oldalon: **0 találat**
- ✅ Automatizált belső link-bejárás: **0 törött belső hivatkozás**
- ✅ Manuális ellenőrzés Playwright + Chromium segítségével: mobil (390px) és asztali
  (1280/1440px) nézetben — mobilmenü, kapcsolati gráf (csomóponttípus/kapcsolattípus/
  időszak szűrők, Graph/Lista nézetváltás, csomópontra kattintás), forrásarchívum
  szűrők, űrlapvalidáció és "nem elérhető" állapot

## Vercel-telepítés

A projekt zero-config módon telepíthető Vercelre (Next.js App Router auto-detektálás).

1. Hozz létre **külön** Vercel projektet: `ai-tenyfeltaro-archivum`.
2. **Kizárólag** az `ai-tenyfeltaro-archivum` GitHub-repositoryhoz kapcsold — ne az
   `ai-kozpenzor` repóhoz, és ne közös Vercel-projektbe.
3. **Root Directory:** a repository gyökere.
4. **Framework Preset:** Next.js (automatikusan felismerve).
5. **Environment Variables:** állítsd be a fent felsorolt, ténylegesen szükséges
   változókat Production és Preview környezetre külön-külön.
6. Indítsd el az első production deploymentet, majd nyisd meg a kapott
   `https://ai-tenyfeltaro-archivum.vercel.app` (vagy foglaltság esetén az alternatív)
   címet, és ellenőrizd manuálisan a fő navigációt, az ügyakta-demót és az űrlapot.

A `next.config.ts` alapvető biztonsági fejléceket állít be (`X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) — egyedi `vercel.json`
jelenleg nem szükséges.

## Tartalomfrissítés

- **Statikus szöveg:** az egyes `src/app/**/page.tsx` fájlokban közvetlenül szerkeszthető.
- **Navigáció, láblécmenü, szervezeti placeholderek:** `src/lib/site-config.ts`.
- **Ügyakta-demó adatai** (entitások, kapcsolatok, idővonal, állítás–forrás mátrix,
  AI-jelzés, érintetti válaszok, változásnapló): `src/lib/case-data.ts` — kizárólag
  fiktív, egyértelműen jelölt adatot szabad ide felvenni.
- **Design tokenek (színek, betűtípusok):** `src/app/globals.css` (`@theme` blokk).

## Tartalmi forrástérkép

| Weboldal-szakasz | Elsődleges forrás | Megjegyzés |
|---|---|---|
| Főoldal | `02_...alapdokumentum.docx` vezetői összefoglaló + `04_...rovid_projektterv.docx` | Webes átfogalmazás |
| A projektről | `02_...alapdokumentum.docx` 1., 2., 3. fejezet | Tömörített, webes átfogalmazás |
| Módszertan (16 lépés) | Feladatleírás 8.3 szakasza + `02_...alapdokumentum.docx` 4. fejezet ("Innováció és AI-módszertan") | A rendszer/ember/nyilvános/belső/ellenőrzés bontás szerkesztői összeállítás |
| Ügyakta-demó | Feladatleírás 8.4–8.10 szakaszai | **Teljes egészében fiktív** eset (`src/lib/case-data.ts`) — nincs valós dokumentumforrása |
| Forrásarchívum | Feladatleírás 8.9 szakasza | Fiktív, szűrhető dokumentumnézet |
| Etika, jog és adatvédelem | `02_...alapdokumentum.docx` "Jogi, adatvédelmi és biztonsági protokoll" szakasz | — |
| Kapcsolódj be | Feladatleírás 8.12 szakasza | Az űrlapmezők a feladatleírás javaslatát követik |
| GYIK | Feladatleírás 8.13 szakasza (kérdéslista) | A válaszok szerkesztői összefoglalók |
| Jogi oldalak | Feladatleírás 12. szakasza | Munkaváltozatok, jogi szakértői ellenőrzés előtt |

## Demóadatok szerkezete

A demonstrációs ügyakta (`src/lib/case-data.ts`) egy **teljes egészében kitalált**
esetet ír le: „Kőrisváros piaccsarnok-ügye”. Az adatmodell:

- `caseEntities` — intézmények, szervezetek, személyek és dokumentumok (`EntityKind`).
- `caseEdges` — a brief 8.5. pontja szerinti kapcsolattípusok (tulajdonosi, vezetői,
  szerződéses, finanszírozási, döntéshozói, dokumentumban való szereplés, hatósági,
  időbeli, forráshivatkozás, vitatott).
- `timelineEvents` — az idővonal eseményei, kategóriával és bizonyossági címkével.
- `claims` — az állítás–forrás mátrix sorai, a feladatleírás 8.7 szakasza szerinti
  állítástípusokkal.
- `flagExample` / `flagStatusDescriptions` — egy konkrét AI-jelzés folyamata és a
  rendszer mind a 9 lehetséges flag-státusza (8.8 szakasz).
- `affectedResponses` — érintetti válaszok, a válasz hiányának tényét is beleértve.
- `changelog` — a publikált tartalom változásnaplója.

## Valódi ügy hozzáadásának folyamata

**Ezen a demón kívül más, valós ügy vagy valós személy jelenleg nem szerepelhet a
weboldalon.** Amikor a szervezet ténylegesen publikálni szeretne egy valós ügyet, az
csak az alábbi lépések után történhet:

1. Elsődleges források ellenőrzése és pontos forráshivatkozás rögzítése.
2. Jogi előszűrés (közérdek, személyes adat, üzleti titok, ártatlanság vélelme).
3. Személyes adatok felülvizsgálata és minimalizálása.
4. Az érintettek dokumentált megkeresése és válaszadási lehetőség biztosítása.
5. A hatósági és bírósági eredmények — az eljárás megszüntetését is beleértve —
   teljes körű, egyenrangú bemutatása.
6. Emberi jóváhagyás: a projektvezető és a jogi ellenőr közös publikálási döntése.

Egy valós ügy kizárólag AI-elemzés alapján nem publikálható.

## Placeholderadatok listája

A következő adatok **placeholderek**, amelyeket a szervezetnek kell megadnia, hiteles
nyilvántartási adatok alapján (`src/lib/site-config.ts` → `orgPlaceholders`):

- A szervezet hivatalos, bírósági nyilvántartás szerinti neve
- Székhely címe, adószám, bírósági nyilvántartási szám
- Kapcsolattartó neve és e-mail-címei (általános, sajtó, technikai hibabejelentés)
- Közösségi média elérhetőségek

## Ismert korlátok

- A `/kapcsolodj-be` űrlap jelenleg **nincs éles e-mail- vagy adatbázis-szolgáltatáshoz
  kötve** (lásd `CONTACT_FORM_WEBHOOK_URL`). Amíg ez nincs beállítva, az űrlap ezt
  nyíltan jelzi, és e-mailes/vágólap-alapú alternatívát kínál.
- Az ügyakta-demó és a forrásarchívum adatai **kizárólag fiktívek**; nem kapcsolódnak
  valódi dokumentumfeldolgozó rendszerhez vagy adatbázishoz.
- Nincs bekötve analitikai szolgáltatás.
- A jogi oldalak (adatkezelés, jogi nyilatkozat, sütik, akadálymentesség) munkaváltozatok,
  jogi szakértői jóváhagyás előtt.
- A weboldal tartalma kizárólag magyar nyelven érhető el.
