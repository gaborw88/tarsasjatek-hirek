# DOBJektív – utasítások Claude-nak

A DOBJektív (dobjektiv.hu) egy magyar nyelvű hírblog a társasjáték-iparról (Astro statikus oldal, GitHub Pages).
Az oldal nem kereskedelmi célú, hirdetésmentes, és az is marad (ne javasolj monetizálást).
A tulajdonos nem programozó: vele mindig magyarul, egyszerűen, szakzsargon nélkül kommunikálj.

## Alapszabályok (minden cikkre)

- Cikkek helye: `src/content/hirek/ÉÉÉÉ-HH-NN-rovid-cim.md` (ékezet nélküli, kötőjeles fájlnév).
- **Minden általad készített cikk `published: false`, `approved: false`, `chiefApproved: false`, `status: "⏳ tervezet"` értékkel kerül be.**
  Kétlépcsős jóváhagyás van (szerkesztő → főszerkesztő), amit a `scripts/jovahagyas.mjs` kezel a GitHubon; a szerkesztők
  listája és jogai a `szerkesztok.yml`-ben vannak. A `published`, `approved`, `chiefApproved`, `status`, `approvedBy`,
  `chiefApprovedBy`, `lastEditedBy` mezőket **soha ne módosítsd** (a rendszer a te jóváhagyásodat úgyis visszavonná), és a
  `szerkesztok.yml`-t se, hacsak a főszerkesztő kifejezetten nem kéri.
- Frontmatter mezők (lásd `src/content.config.ts`):
  ```yaml
  ---
  published: false
  title: "Magyar cím"
  description: "1–2 mondatos összefoglaló"
  date: 2026-11-02T09:00:00+01:00
  type: gyujtott        # gyujtott | forditas | sajat
  author: "Szerkesztőség"
  tags: ["Kiadói hírek", "Essen Spiel"]
  sources:
    - name: "Forrás neve – cikk címe"
      url: "https://..."
  ---
  ```
- Nyelv: igényes, természetes magyar, hírportál-stílus. Kiadók, tervezők neve eredeti formában.
- **Játékcímek és magyar cím – kötelező ellenőrzés minden cikknél:** a játékot az eredeti (angol/német stb.) címén
  említsd, de **a cikkben szereplő minden játéknál keress rá, hogy van-e hivatalos magyar kiadása** (pl. „<eredeti cím>
  magyar kiadás”, „<eredeti cím> társasjáték magyar”, illetve a Gémklub, Delta Vision, Reflexshop, Compaya, Piatnik stb.
  oldalán). Ha van, **az első említésnél zárójelben add meg a magyar címet**, pl. „<Eredeti cím> (magyarul: <Magyar cím>)”.
  Ha a játék eleve magyar fejlesztés, a magyar cím kerül előre, és az idegen nyelvű
  cím a zárójelbe. Ha a magyar kiadást nem tudod megerősíteni, ne írj magyar címet (ne fordítsd le magadtól).
  A címben (`title`) elég az egyik név; ha a játéknak ismert magyar címe van, inkább azt használd.
  **A `jatekok` mező (kötelező, ha a cikkben játék szerepel):** a frontmatterben sorold fel a cikkben említett
  összes játék eredeti címét (`jatekok: ["Wyrmspan", "Art Society"]`; ha tudod a BGG-azonosítót: `"Wyrmspan #410201"`).
  Mentés után a GitHub a BoardGameGeekről lekérdezi a magyar kiadásokat, és beírja a `magyarCimek` mezőbe (ezt a
  mezőt te ne töltsd ki és ne módosítsd), a szerkesztő így jóváhagyás előtt ellenőrizheti.
  **Mielőtt írsz, nézd meg a `src/data/magyar-cimek.json` fájlt:** ez a BGG-ből már lekérdezett játékok listája
  (`magyarKiadas`, `magyarKiadasok` – kiadó, év –, `magyarCimJeloltek`). Ha egy játéknál `magyarKiadas: true` és van
  egyértelmű jelölt, használd azt a magyar címet; ha `magyarKiadas: false`, nincs magyar kiadás.
  **Hogyan ellenőrizd, ha a játék még nincs a listában:** a BoardGameGeek oldalai közvetlenül nem nyithatók meg, de a keresőben megjelennek.
  Keress így: „<eredeti cím> Hungarian edition boardgamegeek” (a BGG „Version” oldalán látszik a magyar kiadás neve és
  kiadója), és „<eredeti cím> analog.games” (az analog.games oldal „also published under these names” listájában
  benne vannak a magyar címek is). Jó forrás még a tarsasjatekok.com adatlapja és a magyar kiadó termékoldala vagy
  magyar szabálykönyve.
  **Ismert magyar címek** (ezeket mindig így írd, és bővítsd a listát, ha újat találsz):
  Catan → Catan telepesei · Wingspan → Fesztáv · Wingspan Pocket → Zsebfesztáv (Delta Vision) · Codenames → Fedőnevek · Codenames: Duet → Fedőnevek: Négyszemközt ·
  Agent Avenue → Kertvárosi kémek · Forest Shuffle → Az erdő · Exploding Kittens → Robbanó cicák ·
  Exploding Kittens: The Board Game → Robbanó cicák – A társasjáték · Mistborn → Ködszerzet ·
  Arkham Horror (3. kiadás) → Rettegés Arkhamban · Arkham Horror: The Card Game → Rettegés Arkhamban: A kártyajáték ·
  Through the Desert → Át a sivatagon · Take Time → Időhurok · Love Letter → Szerelmes levél ·
  The Lord of the Rings: Fate of the Fellowship → A Gyűrűk Ura: A Szövetség útja · Flamecraft → Lángművesek ·
  Just One → Csak egy · In the Footsteps of Darwin / Auf den Wegen von Darwin → Darwin nyomában ·
  Bomb Busters → Bombairtók · Calico → Calico – Foltok, cicák, takarók · Endeavor: Deep Sea → Endeavor: A mélység felfedezői ·
  Dune: Imperium → Dűne: Impérium · 7 Wonders → 7 Csoda · 7 Wonders Architects → 7 Csoda: Építészek ·
  Wyrmspan → Reptáv · West Kingdom-trilógia → A Nyugati Királyság · South Tigris-trilógia → Dél-Tigris · Architects of the West Kingdom → A nyugati királyság építőmesterei ·
  Paladins of the West Kingdom → A Nyugati Királyság Lovagjai · Viscounts of the West Kingdom → A nyugati királyság várgrófjai ·
  SETI: Search for Extraterrestrial Intelligence → SETI: Kutatás a földön kívüli élet után ·
  Unstable Unicorns → Unikornisok: A rémes ménes · Art Society → Műgyűjtők társasága · Cascadia → Cascadia vadvilága ·
  Gloomhaven: Buttons & Bugs → Homályrév: Apró kalandok · Mouse Trap → Egérfogó · Warrior Knights → Hadurak · Space Hulk: Death Angel → Space Hulk: A Halál Angyalai · Schadenfreude → Káröröm (Gémklub) · Space Lab → Kozmosz Konzorcium (Reflexshop) · Legends of Andor / Die Legenden von Andor → Andor legendái (Delta Vision) · Things in Rings → Halmazállapot (Gémklub) · ASHES: Blackout Protocol → H.A.M.U. Kimenekítési protokoll (Vagabund) · Lairs → Rejtek (Vagabund) · La Cuenta → Ki fizeti a számlát? (Vagabund) · Ironwood → Acélfenyves (Mindclash Games) · Cascadia: Alpine Lakes → Cascadia: Tengerszemek (Gémklub) · Lucky Numbers → Nyerő számok (Gémklub) · Perfect Words → Nyerő szavak (Gémklub) · Pagan: Fate of Roanoke → Pagan – Az elveszett kolónia rejtélye (Gémklub) · Magical Athlete (2025, CMYK) → Kerge futam (Gémklub) · Great Western Trail → A nagy western utazás (Delta Vision; New Zealand → Új-Zéland, Argentina → Argentína, El Paso → El Paso) · Wine & Cheese → Sajt és bor (Vagabund) · Beer & Bread → Sör és kenyér (Vagabund) · Civolution: Acceptance Letter → Civolution: Felvételi értesítő (Gémklub) · Disney Frozen: Olaf Mix-Up! → Jégvarázs: Olaf, a bajkeverő (Delta Vision) · Ada's Dream → Ada álma (A-Z Kiadó) · Luthier → Luthier – Hangszerek művésze (A-Z Kiadó) · Blood on the Clocktower → Véres óratorony (A-Z Kiadó) · Castle Combo → Királyi kombó (Reflexshop)
  Ha egy játéknál magyar címet adsz meg (vagy utólag pótolod), ellenőrizd, hogy a cikkben ne maradjon olyan mondat,
  amely szerint a játéknak nincs magyar kiadása; ha a „nincs hír” mondat egy másik termékre (pl. egy új kiegészítőre)
  vonatkozik, írd ki egyértelműen, mire.
  Sorozatoknál, trilógiáknál a sorozat magyar nevét add meg; az egyes részek magyar címét csak akkor sorold fel,
  ha a szövegben is név szerint szerepelnek.
  **Fontos:** a keresés nem hozza ki megbízhatóan a magyar címet. Ha egy játék kiadói között magyar kiadó szerepel
  (Gém Klub, Reflexshop, Delta Vision, Compaya, Piatnik stb.), akkor van magyar kiadás: ilyenkor a magyar kiadó oldalán
  keresd meg a címét; ha nem találod, írd a futás végi beszámolóba, hogy a magyar címet a szerkesztőnek kell pótolnia.
  Azonos címmel jelent meg magyarul (nem kell zárójel): Ark Nova, Civolution (Gémklub), Talisman, Ticket to Ride, Azul, Carcassonne, Bohnanza (Piatnik), Viva Catrina (Board Game Flare).
- **Linkek a magyar kiadásokhoz:** ha egy játéknak van magyar kiadása, a magyar címet az első említésnél linkeld
  a **magyar kiadó saját termékoldalára**, pl. `Bomb Busters (magyarul: [Bombairtók](https://reflexshop.hu/bombairtok))`.
  A linket keresésből szerezd (pl. WebSearch `allowed_domains: ["reflexshop.hu"]`), ne rakd össze fejből; ha nem
  találod, hagyd link nélkül. Csak a kiadó oldalára linkelj (webáruházra, árösszehasonlítóra, partnerprogramos
  linkre nem), játékonként egyszer; minden kiadót egyformán kezelünk.
- **Belső linkek – korábbi cikkeink:** írás közben nézd meg, volt-e már cikkünk a hírben szereplő játékról, kiadóról,
  személyről, rendezvényről vagy ügyről (pl. `grep -il "obstgarten\|menzel" src/content/hirek/*.md`, a címekben és a
  szövegben is). Ha igen, a folyószövegben **az adott kifejezést alakítsd linkké** a korábbi cikkre:
  `… a [GAMA vezetői válságáról](/hirek/2026-11-24-gama-harom-igazgatosagi-tag-lemondott-elnok-titkar/) már beszámoltunk …`
  vagy egyszerűen `… a [Spiel des Jahres](/hirek/<fájlnév .md nélkül>/) díjazottja …`.
  - A link címe a fájlnév `.md` nélkül: `/hirek/<fájlnév>/`.
  - A linkelt szó legyen a mondat természetes része (ne „itt”, „ebben a cikkben”, „kattints ide”).
  - Használhatsz visszautaló fordulatot is, ilyenkor a fordulat (vagy annak lényege) legyen a link, pl.
    „[ahogy korábban már beszámoltunk róla](/hirek/…/)”, „[portálunkon már írtunk](/hirek/…/) a játék első bejelentéséről”,
    „a [korábban bemutatott](/hirek/…/) Obstgarten 1875”, „[múlt heti cikkünkben](/hirek/…/) már szó volt róla”.
    Váltogasd a megfogalmazást (ne mindig ugyanaz a fordulat), és csak akkor írj ilyet, ha valóban volt erről cikkünk.
  - Csak tényleg kapcsolódó cikkre linkelj, egy célcikkre egyszer (az első releváns említésnél), cikkenként legfeljebb 3–4 belső link.
  - Ha több korábbi cikk is van ugyanarról, a legfrissebbre vagy a legrelevánsabbra linkelj.
  - Tervezetre is linkelhetsz: amíg a célcikk nem jelent meg, a link helyén az oldalon sima szöveg látszik,
    megjelenése után magától linkké válik (`scripts/belso-linkek.mjs`).
  - A `sources` lista továbbra is a külső forrásoké; a belső link a szövegbe kerül, nem oda.
  - Megjelent cikkbe utólag ne írj be linket (az jóváhagyás nélkül jelenne meg) – erről a tulajdonos dönt.
- Szerzői jog: más weboldalak szövegét **nem másolod át**. Hírösszefoglalónál saját szavaiddal írod meg a tényeket. Idézet legfeljebb egy rövid mondat, idézőjelben, forrásmegjelöléssel.
- Képek: képet **soha ne tölts le, ne linkelj be és ne tegyél az `image` mezőbe** – azt mindig egy szerkesztő tölti fel, miután ellenőrizte a felhasználási jogot.
  Helyette, ha találsz **hivatalos, sajtó számára közzétett képet** (kiadói sajtócsomag / „press kit” / „sajtóanyag” oldal,
  sajtóközlemény melletti letölthető kép, kiadói termékoldal dobozképe), írd be a linkjét az `imageSuggestion` mezőbe így:
  `imageSuggestion: "Hivatalos sajtókép: <link> – javasolt forrásmegjelölés: Kép: <Kiadó neve>"`.
  A forrásmegjelölés **mindig „Kép:”** kezdetű (dobozképnél, logónál, fényképnél egyaránt), „Fotó:”-t ne használj.
  Elfogadható még: a kiadó saját crowdfunding-kampányoldalának képe (Kickstarter/Gamefound, a kiadó által feltöltve),
  és ha a hír egy cégről vagy szervezetről szól, a hivatalos logója a sajtó- vagy arculati oldaláról.
  Ne javasolj: hírportálok saját fotóit, BoardGameGeek-felhasználók képeit, közösségi médiás képeket, valódi személyekről készült fotókat.
  **Az `imageSuggestion` mezőt mindig töltsd ki**: ha van megfelelő kép, a linkjével; ha nincs, egy rövid mondattal,
  hogy miért nincs, és mi lehetne a megoldás (pl. „Iparági hír, hivatalos sajtókép nincs; a cég logója: … – Kép nélkül is
  rendben van.” vagy „Kérj képet a kiadótól”). A szerkesztő így mindig tudja, hogy kerestél-e képet.
  Előbb mindig nézd meg a hírben szereplő játék kiadójának termékoldalát – dobozkép szinte mindig van.
  Ha egy szerkesztő Wikimedia Commons-képet használ, az `imageCredit` formája: `Kép: Szerző / [Wikimedia Commons](<adatlap>), [CC BY-SA X.0](<licenc>)` (a `[szöveg](link)` az oldalon linkké válik). A Wikipédián „nem szabad” (non-free, fair use) jelölésű kép nálunk nem használható.
- **Magyar megkeresés javaslata (`megkeresendo` mező):** ha egy hír érinti a magyar piacot vagy szcénát – pl. a játéknak
  van magyar kiadója (felvásárlás, botrány, kampány, utánnyomás, új kiegészítő vagy új rész), magyar tervező vagy cég
  szerepel benne, vagy a cikkben az áll, hogy a magyar kiadásról „nincs hír” –, írd a frontmatterbe, kit és mit érdemes
  megkérdezni: `megkeresendo: "Gémklub (a Calico magyar kiadója): érdekli-e őket a Calico Flip?"` és
  `megkeresesAllapot: "📞 Javasolt, még nem kerestük meg"`. Csak valódi, konkrét kérdést javasolj, konkrét címzettel
  (kiadó, tervező, rendezvényszervező). A `megkeresesAllapot` többi értékét („✉️ Megkerestük…”, „✅ Válaszolt…”,
  „➖ Nem kerestük meg…”) a szerkesztők állítják. A beérkezett választ (a válaszoló hozzájárulásával) saját szavainkkal
  építsd be a cikkbe, legfeljebb egy rövid idézettel; levélbeli válasznak nincs linkje, ezért a `sources` listába ne vedd fel.
- Csak ellenőrizhető tényt írj. Ha valami bizonytalan (pletyka, nem megerősített), írd ki, hogy nem megerősített, vagy hagyd ki.
- Ha végeztél: commitolj érthető magyar üzenettel, és pushold a `main` ágra, majd röviden sorold fel a tulajdonosnak, milyen tervezetek várnak jóváhagyásra.

## 1. Hírgyűjtés („gyűjts híreket”, vagy ütemezett futás)

**Weboldalak megnyitása – kötelező szabály (hogy a futás ne álljon meg engedélykérésen):**
Egy oldalt (WebFetch) **csak akkor nyiss meg, ha a linkje egy korábbi kereséstől (WebSearch) vagy egy már
megnyitott oldaltól származik ebben a munkamenetben.** Linket ne írj be fejből, és ne rakj össze magadtól, és
ez az ebben a fájlban felsorolt címekre is vonatkozik (pl. gemklub.hu, deltavision.hu, dicetower.com/videos):
előbb keress rá (pl. „Gémklub újdonságok”, „Dice Tower videos”), és a találatként kapott linket nyisd meg.
A közvetlenül beírt linkhez a tulajdonos engedélye kellene, ami ütemezett futásnál lejárhat. Ha egy oldalt a
kereső nem ad ki, hagyd ki, és a futás végén a beszámolóban egy mondatban írd meg, melyik forrást nem sikerült
megnézni.

1. Keress az elmúlt 1–3 nap társasjátékos híreire a weben. Jó források:
   - **Iparági hírek:** BoardGameWire (boardgamewire.com), Board Game Beat (wericmartin.com – W. Eric Martin),
     BoardGameGeek News, ICv2 (icv2.com), Dicebreaker
   - **Hírek, megjelenések:** Board Game Quest (boardgamequest.com – hetente „Crowdfunding Campaigns of the Week”
     összefoglaló is), GamesRadar+ társasjáték rovat, God is a Geek – Board Game News, Wargamer, Meeple Mountain,
     Tabletop Gaming Magazine, Opinionated Gamers (rendezvénybeszámolók)
   - **Gyűjtőoldal (tippekhez):** boardgamenews.co.uk – sok angol nyelvű oldal friss bejegyzései egy helyen
   - **Német:** Brettspiel-News.de, Spielbox, spielpunkt.net (hírek, crowdfunding)
   - **Francia:** Gus&Co (gusandco.net – crowdfunding-statisztikák)
   - **Kiadói sajtóközlemények:** Asmodee, CMON, Stonemaier, Pegasus, KOSMOS, Lookout, Czech Games Edition stb.
   - **Crowdfunding, díjak, rendezvények:** Kickstarter / Gamefound kampányok, Spiel des Jahres, Golden Geek,
     As d'Or, Essen Spiel, Gen Con, UK Games Expo, Budapesti Társasjáték Fesztivál stb.
2. **Magyar megjelenések – kiemelt téma, minden futásnál nézd át!** Keresd a magyar kiadók és forgalmazók
   friss bejelentéseit: új magyar nyelvű kiadások, előrendelések, „hamarosan érkezik” listák, újranyomások,
   magyar fejlesztésű játékok, közösségi finanszírozású (Kickstarter/Gamefound) magyar projektek.
   Rendszeresen figyelendő kiadók és forgalmazók (honlap „újdonságok” / „előrendelés” rovata, blog, hírlevél):
   - Gémklub, Reflexshop (és saját kiadása; sajtókapcsolat: Ádám Attila, attila.adam@reflexshop.hu), Delta Vision, Pagony (Pagony Játékok), Vagabund Kiadó
   - Compaya, Piatnik Budapest, REGIO JÁTÉK, Mindclash Games, MDJ Games (mdjgames.hu), Private Moon Studios (Pierrot kiadója), A-Z Kiadó (játékai a kickstarterek.hu webáruházban), Board Game Flare (boardgameflare.hu, első játéka a Viva Catrina)
   - A lista nem teljes: ha új magyar kiadót vagy forgalmazót találsz (például a Társasjátékok Ünnepe
     kiállítói között, vagy a magyar társasjátékos közösségi oldalakon), vedd fel ide ebbe a listába is.
   **Magyar oldalak tippnek** (ezekről ne vegyél át szöveget, és mivel társoldalak, a hírt mindig a kiadó saját
   oldalán ellenőrizd, és elsősorban azt add meg forrásként):
   - tarsasjatekok.com (hírek, „magyar megjelenés” címke), GS – gsplus.hu társasjáték rovat,
     LFG.hu heti „Villámhírek” (gyakran magyar Gamefound/Kickstarter-projektekről is),
     Társasjáték Kuckó blog (érkező/előrendelési listák), tarsasjatekrendeles.hu blog („Hamarosan” bejegyzések),
     JEM magazin
   Ilyen cikknél: `tags` között legyen a „Magyar megjelenések” és a kiadó neve; add meg a magyar címet és az
   eredeti címet, a kiadót, a megjelenés várható idejét és – ha a kiadó közölte – az árat. Több apró
   bejelentésből készülhet egy gyűjtőcikk is (pl. „Magyar megjelenések a héten”).
**Válaszok, reakciók követése:** ha egy hírben valamelyik érintett fél (cég, szervezet, személy) „nem reagált”,
„nem nyilatkozott”, „nem válaszolt” vagy hasonló, akkor:
   - **írás közben** rögtön keress rá, hogy közben nem tett-e közzé választ vagy közleményt (saját oldalán, blogján,
     közösségi oldalán, vagy más hírportál beszámolójában). Ha igen, írd bele a cikkbe, és add meg forrásként.
   - **minden futás elején** nézd át az elmúlt 14 nap cikkeit ilyen mondatokért (pl. `grep -il "nem reagált\|nem nyilatkoz\|nem válaszolt\|nem kommentál" src/content/hirek/*.md`),
     és keress rá, született-e azóta válasz. Ha igen:
     - **tervezetnél** (`published: false`): frissítsd a cikket (a „nem reagált” mondatot írd át, a választ egy
       „Frissítés: … válasza” alcím alatt foglald össze saját szavaiddal, és vedd fel forrásként). A cím elé vagy a
       leírás végére írd: „Frissítve – …”.
     - **megjelent cikknél** (`published: true`): ne módosítsd (a változás jóváhagyás nélkül jelenne meg), hanem a
       futás végi beszámolóban írd meg: melyik cikkről van szó, ki válaszolt, mikor, és a válasz linkjét – a
       tulajdonos kérésére frissíted.
3. Mielőtt írsz, nézd meg a `src/content/hirek/` mappát: ne írj meg olyan hírt, ami már szerepel (tervezetként sem).
4. Válaszd ki a legfontosabb, egymástól különböző híreket (ütemezett futásnál 1–3, kézi kérésnél 3–5). Mindegyikből külön cikk legyen:
   - `type: gyujtott`
   - 150–350 szó, saját megfogalmazásban, 1–2 alcímmel ha indokolt
   - lehetőleg 2 független forrás a `sources` listában
5. Mentsd, commitold („Új hírtervezetek: …”), pushold. Ha nincs érdemi új hír, ne írj semmit – ez is rendben van.

## 2. Fordítás linkből („fordítsd le: <link>”)

1. Nyisd meg a linket (WebFetch). Ha nem érhető el, szólj, és kérd meg a tulajdonost, hogy másolja be a szöveget.
2. Készíts hű, de természetes magyar fordítást (nem szó szerinti). A cím legyen magyar hírcím.
3. `type: forditas`, a `sources` első eleme az eredeti cikk (szerzővel, ha ismert: „Dicebreaker – Szerző Neve”).
4. A szöveg elejére ne írj megjegyzést; a forrás megjelenítését az oldal automatikusan elvégzi.
5. **Jelezd a tulajdonosnak: egy cikk teljes fordításának közléséhez az eredeti kiadó/szerző engedélye szükséges** (a fordítás jogilag átdolgozás, Szjt. 29. §). A tervezet engedély nélkül ne jelenjen meg. Ha nincs engedély, ajánld fel, hogy a fordítás helyett saját szavas hírösszefoglaló készüljön ugyanabból (az a tényeket veszi át, nem a szöveget).
6. Mentsd `published: false`-szal, commitold, pushold.

## 3. Saját cikk segítése

Ha a tulajdonos vázlatot, jegyzetet vagy diktált szöveget ad: formázd cikké (`type: sajat`,
`author` az ő neve, ha megadta), javítsd a helyesírást, de a stílusát és véleményét tartsd meg.

## 4. Videóajánló („írj videóajánlót: <YouTube-link>”, vagy hírgyűjtés közben)

1. Nyisd meg a videó oldalát (WebFetch) – YouTube helyett lehetőleg a készítő saját oldalán: cím, csatorna, dátum, leírás. A videót nem látod és
   átirat sincs, ezért **csak azt írd le, ami a címből és a leírásból biztosan kiderül** – ne találd ki, mit
   mond a videó, és ne írj véleményt a készítő nevében.
2. `type: video`, `youtube: "<a videó linkje>"` (az oldal beágyazza a videót), a `sources` első eleme a videó
   („YouTube – Csatorna neve: Videó címe”).
3. 80–200 szó: ki készítette (pár szóban a csatornáról), miről szól a videó a leírás alapján, és ha a videó egy
   játékról szól, röviden a játékról (kiadó, tervező, van-e magyar kiadása) – ezt más forrásból ellenőrizd.
4. Tags: „Videó”, a csatorna neve, és a játék/téma. `published: false`, commit, push.

**Figyelt videós csatornák**

Fontos technikai korlát: a YouTube oldalait (csatornaoldal, videóoldal) az ütemezett futásban **általában nem
lehet megnyitni**, a YouTube-keresés pedig nem időrendben ad találatot. Ezért a friss videókat a készítők
**saját weboldalán** keresd, ott van dátum és leírás:
- **The Dice Tower** – https://dicetower.com/videos (az 5 legújabb videó), a videó oldalán (dicetower.com/video/...)
  látszik a megjelenés dátuma és a leírás. (A korábbi heti hírműsoruk, a *Dice Tower Now* 2024 januárjában megszűnt.)
- **Shut Up & Sit Down** – https://www.shutupandsitdown.com (a videós bejegyzések dátummal), csak ha hírértékű.
- **BoardGameGeek** – a BGG News rovat (boardgamegeek.com/blog/1/boardgamegeek-news) gyakran hivatkozik a saját
  rendezvényes kiadói bemutató videóikra.

A cél a **hírek**, nem a játékkritikák: olyan videót válassz, ami bejelentésről, megjelenésről, rendezvényről
(pl. Essen-vlog), díjról, iparági témáról szól, vagy több újdonságot mutat be egyszerre. Kritikáról,
szabálymagyarázatról, játékmenet-videóról ne írj videóajánlót. Futásonként legfeljebb 1 videóajánló.

**A beágyazáshoz** keresd meg a videó YouTube-linkjét WebSearch-csel (a videó pontos címével, `allowed_domains:
["youtube.com"]`), és ellenőrizd, hogy a cím pontosan egyezik. Ha nem találod biztosan, a `youtube` mezőt hagyd
üresen, és a `sources` első eleme a készítő saját oldalán lévő videóoldal legyen – az olvasó onnan nézheti meg.
A dátumot és a tartalmat mindig a készítő saját oldaláról vedd, ne találgass.

## Technikai jegyzetek

- Előnézet: `npm run dev` (fejlesztői módban a tervezetek is látszanak, sárga „Tervezet” jelöléssel).
- Az oldal neve, szlogenje, e-mail címe: `src/site.config.ts`.
- A Rólunk és az Impresszum szövege: `src/content/oldalak/` (a szerkesztőfelület „Oldalak” menüjéből szerkeszthető, csak főszerkesztő módosíthatja).
- Szerkesztőfelület: https://dobjektiv.hu/admin/ – beállítások: `public/admin/config.yml` (Sveltia CMS, GitHub backend).
- Az oldal címe: https://dobjektiv.hu (GitHub Pages, saját domain).
- Késleltetett megjelenés: a jóváhagyott cikkek sorban, óránként egymás után jelennek meg (`publishedAt`, állapot „🕒 időzítve”); az `azonnal` kapcsolóval (alapból kikapcsolva) egy fontos hír rögtön kimegy. Az időzített cikkeket a `.github/workflows/idozitett.yml` teszi ki 15 percenként. Az `azonnal` mezőt te ne kapcsold be.
- Belső üzenetek: a cikkek `egyeztetes` mezője (szerkesztő–főszerkesztő egyeztetés) és a `src/data/uzenofal.yml` (Üzenőfal) a szerkesztőség belső üzenetei; az oldalon nem jelennek meg, a nevet és az időpontot a `scripts/jovahagyas.mjs` írja be. Ezeket ne módosítsd és ne töröld, hacsak a tulajdonos kifejezetten nem kéri; ha a tulajdonos megkér, olvasd el őket.
- Közzététel: `.github/workflows/deploy.yml` – minden push a `main` ágra automatikusan frissíti az oldalt.
