import Image from "next/image";
import foodImage from "../public/images/french-toast-milk-tea.webp";
import interiorBoothsImage from "../public/images/interior-booths.webp";
import interiorColourImage from "../public/images/interior-colour-signage.webp";
import interiorLayoutImage from "../public/images/interior-layout.webp";
import menuImage from "../public/images/menu-structure.webp";
import milkTeaImage from "../public/images/milk-tea.webp";

const navigation = [
  ["About", "#about"],
  ["Food & Objects", "#food-objects"],
  ["Spaces & Service", "#spaces-service"],
  ["Voices & Memory", "#voices-memory"],
  ["Digital Reflection", "#digital-reflection"],
  ["Method & Ethics", "#method-ethics"],
  ["References", "#references"],
] as const;

const lenses = [
  {
    number: "01",
    title: "Food",
    category: "Material",
    text: "Recipes, pairings, menus and table objects make everyday culture visible.",
  },
  {
    number: "02",
    title: "Space",
    category: "Spatial",
    text: "Compact layouts and shared tables shape how people move, meet and belong.",
  },
  {
    number: "03",
    title: "Service",
    category: "Practice",
    text: "Speed, shorthand and familiar routines carry knowledge through repeated action.",
  },
  {
    number: "04",
    title: "Memory",
    category: "Oral",
    text: "Personal recollections connect ordinary meals to migration, change and home.",
  },
  {
    number: "05",
    title: "Identity",
    category: "Social",
    text: "Everyday habits help people negotiate cultural identity across places.",
  },
] as const;

const materialRecords = [
  {
    code: "M.01",
    title: "Drinks and everyday rhythm",
    text: "Milk tea and other familiar drinks can hold more than ingredients. Their preparation, timing and presentation form a repeated cultural practice.",
  },
  {
    code: "M.02",
    title: "Menus and mixed language",
    text: "Names, translations and combinations on a menu can show adaptation in action. A digital record can preserve these relationships without identifying a business.",
  },
  {
    code: "M.03",
    title: "Table objects",
    text: "Cups, plates, order slips and laminated surfaces are ordinary things. Read together, they reveal how a place is organised and remembered.",
  },
] as const;

const interviewThemes = [
  {
    number: "01",
    title: "Everyday belonging, memory and social relationships",
    text: "The heritage value of a cha chaan teng comes not only from its menu, but also from repeated everyday contact. Relationships among regular customers, staff, families and friends turn the restaurant into a space of familiarity, memory and community.",
    quotes: [
      {
        code: "C01",
        participant: "P01",
        text: "Daily interaction creates a bond between customers and staff. That relationship is intangible, but it is an important part of cha chaan teng culture.",
      },
      {
        code: "C07",
        participant: "P02",
        text: "For me, cha chaan teng culture represents home and everyday life. Growing up, visiting a cha chaan teng was very ordinary.",
      },
    ],
  },
  {
    number: "02",
    title: "Authenticity through food, skills and tacit knowledge",
    text: "Authenticity is carried through classic dishes, Hong Kong-style drinks, production methods, language and atmosphere. Some knowledge can be written down, while other knowledge depends on experience, repetition and embodied practice.",
    quotes: [
      {
        code: "C02",
        participant: "P01",
        text: "The production knowledge should be preserved because it is an important part of Hong Kong’s intangible heritage.",
      },
    ],
  },
  {
    number: "03",
    title: "Local adaptation as cultural translation",
    text: "Operating in Britain requires restaurants to reduce unfamiliarity through service choices, taste adjustments and clearer English explanations. Both participants described this as a way of helping people enter the culture while retaining classic dishes and a recognisable Hong Kong identity.",
    quotes: [],
  },
  {
    number: "04",
    title: "Commercial sustainability and cultural responsibility",
    text: "A cha chaan teng must remain financially viable if its cultural space is to continue. At the same time, decisions about menus, service and presentation shape how culture is represented. Commercial success and cultural responsibility therefore coexist in continuing tension.",
    quotes: [
      {
        code: "C10",
        participant: "P02",
        text: "We try to balance commercial success with staying true to our cultural roots.",
      },
    ],
  },
  {
    number: "05",
    title: "Contextual and ethical digital preservation",
    text: "Social platforms can promote attractive food and practical information, but they rarely preserve history, production knowledge or everyday relationships. A heritage website can add context and interpretation, provided that privacy, consent, accuracy, attribution and future updates remain central.",
    quotes: [
      {
        code: "C11",
        participant: "P02",
        text: "A heritage project can provide more context and help people understand the stories behind the food.",
      },
    ],
  },
] as const;

export default function Home() {
  return (
    <div id="top" className="site-frame">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Everyday Heritage home">
            <span className="brand-mark" aria-hidden="true">
              CCT
            </span>
            <span className="brand-copy">
              <strong>Everyday Heritage</strong>
              <small>Research folio</small>
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-list">
              {navigation.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <aside className="hero-margin" aria-label="Exhibition record">
            <span className="folio-number" aria-hidden="true">
              01
            </span>
            <p>
              The ordinary is not static. It is practised, repeated and
              remembered.
            </p>
            <span className="margin-rule" aria-hidden="true" />
            <small>Filed · Sheffield · 2026</small>
          </aside>

          <div className="hero-copy">
            <p className="eyebrow">MA Digital Arts &amp; Humanities Project</p>
            <h1 id="hero-title">
              Cha Chaan Teng:
              <em>Everyday Heritage</em>
            </h1>
            <p className="subtitle">
              Preserving and Promoting Cha Chaan Teng Culture through a Digital
              Site
            </p>
            <p className="hero-lead">
              A small public exhibition about the food, spaces, service,
              memories and identities connected to Hong Kong-style cafés. The
              project studies anonymous Sheffield contexts while asking what a
              website can preserve—and what must remain beyond the screen.
            </p>
            <a className="text-link" href="#about">
              Explore the exhibition <span aria-hidden="true">↓</span>
            </a>
          </div>

          <aside className="record-card" aria-label="Catalogue record">
            <div className="record-topline">
              <span>Catalogue record</span>
              <span>CCT / 01</span>
            </div>
            <p className="record-term">
              Cha chaan teng
            </p>
            <div className="record-definition">
              <small>Cha chaan teng</small>
              <p>
                The Cantonese name for Hong Kong-style cafés shaped by hybrid
                food, efficient service and the rhythms of everyday life.
              </p>
            </div>
            <dl className="record-meta">
              <div>
                <dt>Subject</dt>
                <dd>Living culture</dd>
              </div>
              <div>
                <dt>Context</dt>
                <dd>Sheffield, UK</dd>
              </div>
              <div>
                <dt>Access</dt>
                <dd>Public, anonymous</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>Digital exhibition</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="about" className="content-section section-shell">
          <div className="section-index" aria-hidden="true">
            02
          </div>
          <div className="section-heading">
            <p className="eyebrow">Case note · About</p>
            <h2>What is a cha chaan teng?</h2>
          </div>
          <div className="prose-grid">
            <p className="large-copy">
              A cha chaan teng is more than a place to eat. It is an everyday
              cultural space where food, language, efficiency, adaptation and
              social memory meet.
            </p>
            <div>
              <p>
                Everyday heritage is carried through repeated habits: how an
                order is made, how a table is shared, which dishes feel
                familiar, and how a place sounds at a busy moment. These details
                can seem too ordinary to archive, yet they help communities
                recognise themselves.
              </p>
              <p>
                This exhibition uses the cha chaan teng as a case study for a
                wider question: can a digital site help everyday heritage
                travel, endure and reach new audiences without turning living
                culture into a fixed or simplified display?
              </p>
            </div>
          </div>
          <div className="project-rationale" aria-label="Project rationale">
            <article>
              <span>Case / Why cha chaan teng</span>
              <h3>Everyday life carries heritage</h3>
              <p>
                A cha chaan teng does more than provide food. It carries
                everyday life, social memory, distinctive spatial practices
                and cultural identity, making it a valuable case through which
                to study everyday heritage.
              </p>
            </article>
            <article>
              <span>Place / Why Sheffield</span>
              <h3>Culture travels and adapts</h3>
              <p>
                Sheffield provides an overseas context in which Hong Kong food
                culture is circulated and adapted. Studying cha chaan teng
                culture here makes it possible to observe how it is represented
                and understood in Britain while supporting situated fieldwork.
              </p>
            </article>
            <article>
              <span>Purpose / For the public</span>
              <h3>More than a place to eat</h3>
              <p>
                The site invites visitors to understand a cha chaan teng as
                everyday culture with historical, memorial and identity value.
                It also introduces the possibilities and limits of using a
                website to preserve and promote this heritage.
              </p>
            </article>
            <article>
              <span>Research / Role of the site</span>
              <h3>Practice and research object</h3>
              <p>
                The website is both the digital practice outcome and an object
                of study within the master&apos;s dissertation. The wider
                project combines literature, interviews, observation and
                website-making to address the research question. This public
                exhibition translates selected findings while supporting
                reflection on digital preservation, promotion, sustainability
                and long-term archiving.
              </p>
            </article>
          </div>
          <figure className="exhibition-figure about-visual">
            <Image
              className="exhibition-image"
              src={interiorColourImage}
              alt="An empty dining area with green booth seating, tiled columns and illuminated Cantonese decorative signs"
              sizes="(max-width: 896px) 100vw, 65vw"
            />
            <figcaption>
              <span>Spatial record · A01</span>
              <p>
                Colour, booth seating, tiled surfaces and illuminated script
                turn interior design into a cultural reference.
              </p>
              <small>Photograph by Yunxi Lei, 2026.</small>
            </figcaption>
          </figure>
          <blockquote className="research-question">
            <span>Research question</span>
            <p>Can a Digital Site Help Preserve and Promote Everyday Heritage?</p>
          </blockquote>
        </section>

        <section className="lenses-section section-shell" aria-labelledby="lenses-title">
          <div className="section-heading compact-heading">
            <p className="eyebrow">Exhibition index</p>
            <h2 id="lenses-title">Five everyday heritage lenses</h2>
          </div>
          <div className="lens-grid">
            {lenses.map((lens) => (
              <article className="lens-record" key={lens.number}>
                <div className="lens-meta">
                  <span>{lens.number}</span>
                  <span>{lens.category}</span>
                </div>
                <h3>{lens.title}</h3>
                <p>{lens.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="food-objects"
          className="content-section section-shell"
          aria-labelledby="food-title"
        >
          <div className="section-index" aria-hidden="true">
            03
          </div>
          <div className="section-heading">
            <p className="eyebrow">Material culture · Food & objects</p>
            <h2 id="food-title">Reading culture through ordinary things</h2>
          </div>
          <p className="section-intro">
            Digital records can place objects in context rather than treating
            them as isolated curiosities. The aim is to show relationships:
            between a drink and a routine, a menu and migration, or a table
            object and a service practice.
          </p>
          <div className="material-ledger">
            {materialRecords.map((record) => (
              <article key={record.code}>
                <span className="record-code">{record.code}</span>
                <h3>{record.title}</h3>
                <p>{record.text}</p>
              </article>
            ))}
          </div>
          <div className="object-gallery" aria-label="Food and object photographs">
            <figure className="exhibition-figure">
              <Image
                className="exhibition-image object-image object-image-cup"
                src={milkTeaImage}
                alt="Hong Kong-style milk tea in a ceramic cup with a saucer and metal spoon"
                sizes="(max-width: 640px) 100vw, (max-width: 896px) 50vw, 22vw"
                loading="lazy"
              />
              <figcaption>
                <span>Object record · M01</span>
                <p>
                  A cup, saucer and spoon place a familiar drink within a
                  repeated service routine.
                </p>
                <small>Photograph by Yunxi Lei, 2026.</small>
              </figcaption>
            </figure>
            <figure className="exhibition-figure">
              <Image
                className="exhibition-image object-image object-image-menu"
                src={menuImage}
                alt="An anonymised bilingual menu whose item names and prices have been deliberately blurred"
                sizes="(max-width: 640px) 100vw, (max-width: 896px) 50vw, 22vw"
                loading="lazy"
              />
              <figcaption>
                <span>Document record · M02</span>
                <p>
                  The bilingual structure remains visible, while item details
                  and prices are obscured to protect the participating venue.
                </p>
                <small>Photograph by Yunxi Lei, 2026; anonymised for publication.</small>
              </figcaption>
            </figure>
            <figure className="exhibition-figure">
              <Image
                className="exhibition-image object-image"
                src={foodImage}
                alt="Hong Kong-style French toast with butter beside a cup of milk tea"
                sizes="(max-width: 640px) 100vw, (max-width: 896px) 50vw, 22vw"
                loading="lazy"
              />
              <figcaption>
                <span>Food record · M03</span>
                <p>
                  French toast and milk tea show how familiar ingredients and
                  hybrid forms meet in everyday cha chaan teng food.
                </p>
                <small>
                  Photograph by Kansir,{" "}
                  <a
                    href="https://creativecommons.org/licenses/by/2.0/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    CC BY 2.0
                  </a>
                  , via{" "}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Cha_Chaan_Teng.jpg"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Wikimedia Commons
                  </a>
                  . Cropped and compressed. Not connected to a participating
                  Sheffield venue.
                </small>
              </figcaption>
            </figure>
          </div>
          <p className="scope-note">
            <strong>Scope note:</strong> these are cultural reading categories,
            not records of a named business or claims attributed to an
            interview participant.
          </p>
        </section>

        <section
          id="spaces-service"
          className="dark-section"
          aria-labelledby="space-title"
        >
          <div className="section-shell dark-grid">
            <div>
              <p className="eyebrow">Practice record · Spaces & service</p>
              <h2 id="space-title">Heritage is also something people do</h2>
              <p className="dark-lead">
                A digital site can describe a room or record an object, but the
                culture of a cha chaan teng is also performed through movement,
                timing, language and interaction.
              </p>
            </div>
            <div className="practice-ledger">
              <article>
                <span>Spatial / 01</span>
                <h3>Compact, shared and adaptable</h3>
                <p>
                  Table arrangements, circulation and visual density can
                  encourage quick movement while still supporting familiarity
                  and social contact.
                </p>
              </article>
              <article>
                <span>Service / 02</span>
                <h3>Knowledge held in rhythm</h3>
                <p>
                  Efficient service depends on embodied knowledge: gestures,
                  shorthand, sequencing and attention learned through repeated
                  practice.
                </p>
              </article>
              <article>
                <span>Translation / 03</span>
                <h3>Culture changes across places</h3>
                <p>
                  In Sheffield, familiar forms may be adapted for new
                  ingredients, audiences and expectations. Change is part of
                  living heritage, not evidence that it has disappeared.
                </p>
              </article>
            </div>
          </div>
          <div className="section-shell space-gallery" aria-label="Interior photographs">
            <figure className="exhibition-figure">
              <Image
                className="exhibition-image space-image"
                src={interiorLayoutImage}
                alt="An empty dining room with closely arranged booths, tables, chairs and place settings"
                sizes="(max-width: 896px) 100vw, 46vw"
                loading="lazy"
              />
              <figcaption>
                <span>Spatial record · S01</span>
                <p>
                  Closely arranged tables and booths show how circulation,
                  service and shared use are organised through space.
                </p>
                <small>Photograph by Yunxi Lei, 2026.</small>
              </figcaption>
            </figure>
            <figure className="exhibition-figure">
              <Image
                className="exhibition-image space-image"
                src={interiorBoothsImage}
                alt="An empty dining area with green and orange booth seating, wall art and ceiling fans"
                sizes="(max-width: 896px) 100vw, 46vw"
                loading="lazy"
              />
              <figcaption>
                <span>Spatial record · S02</span>
                <p>
                  Seating colour, wall imagery and repeated place settings
                  create atmosphere without showing customers.
                </p>
                <small>
                  Photograph by Yunxi Lei, 2026; customers removed for privacy.
                </small>
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="voices-memory"
          className="content-section section-shell"
          aria-labelledby="voices-title"
        >
          <div className="section-index" aria-hidden="true">
            04
          </div>
          <div className="section-heading">
            <p className="eyebrow">Oral history · Voices & memory</p>
            <h2 id="voices-title">Memory gives ordinary places meaning</h2>
          </div>
          <div className="memory-layout">
            <div>
              <p className="large-copy">
                Across both interviews, cha chaan teng culture emerged as a
                living form of everyday heritage.
              </p>
              <p>
                Food and drink provide an entry point, but cultural meaning is
                also carried by production skills, language, service,
                relationships, adaptation and the practical work of keeping a
                cultural space open.
              </p>
            </div>
            <aside className="transcript-boundary">
              <span>Interview record · 04/A</span>
              <h3>Two anonymised interviews, one cross-case reading.</h3>
              <p>
                The findings draw on two anonymised semi-structured interviews.
                Participants are identified only as P01 and P02. The selected
                English extracts were reviewed for direct and indirect
                identifiers before publication.
              </p>
            </aside>
          </div>

          <div className="theme-findings" aria-label="Five interview themes">
            {interviewThemes.map((theme) => (
              <article className="theme-record" key={theme.number}>
                <span className="theme-number">Theme {theme.number}</span>
                <div className="theme-body">
                  <h3>{theme.title}</h3>
                  <p className="theme-description">{theme.text}</p>
                  {theme.quotes.length > 0 && (
                    <div className="theme-quotes">
                      {theme.quotes.map((quote) => (
                        <blockquote className="finding-quote" key={quote.code}>
                          <p>“{quote.text}”</p>
                          <cite>
                            <span>{quote.code}</span> · {quote.participant}
                          </cite>
                        </blockquote>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="cross-case-summary">
            <article>
              <span>Strongest shared finding</span>
              <p>
                No single dish carries the culture by itself. Food, skills,
                space, language and social relationships work together, which
                means promotional images alone cannot preserve everyday
                heritage.
              </p>
            </article>
            <article>
              <span>Key difference</span>
              <p>
                P01 described culture through front-line relationships, rhythm
                and practical knowledge. P02 focused more on business choices,
                records and the need to explain culture in context.
              </p>
            </article>
          </div>
        </section>

        <section
          id="digital-reflection"
          className="reflection-section section-shell"
          aria-labelledby="reflection-title"
        >
          <div className="section-heading wide-heading">
            <p className="eyebrow">Critical reflection · Digital preservation</p>
            <h2 id="reflection-title">
              What can a digital site preserve—and what cannot it keep?
            </h2>
          </div>
          <div className="reflection-ledger">
            <article className="can-preserve">
              <span className="ledger-label">The site can preserve</span>
              <ul>
                <li>
                  <strong>Context:</strong> links between food, objects, space,
                  service and memory.
                </li>
                <li>
                  <strong>Documentation:</strong> selected text, images,
                  descriptions and approved testimony.
                </li>
                <li>
                  <strong>Access:</strong> an introduction for audiences who
                  cannot visit a physical exhibition.
                </li>
                <li>
                  <strong>Connections:</strong> themes that can be compared,
                  searched and revisited over time.
                </li>
              </ul>
            </article>
            <article className="cannot-preserve">
              <span className="ledger-label">The site cannot preserve</span>
              <ul>
                <li>
                  <strong>Taste and smell:</strong> sensory experience cannot
                  be reproduced as data.
                </li>
                <li>
                  <strong>Atmosphere:</strong> sound, pace and density change
                  from moment to moment.
                </li>
                <li>
                  <strong>Interaction:</strong> real hospitality and human
                  relationships cannot be replaced by a screen.
                </li>
                <li>
                  <strong>A fixed truth:</strong> living culture continues to
                  change beyond the archive.
                </li>
              </ul>
            </article>
          </div>
          <p className="reflection-conclusion">
            The value of the website is therefore not completeness. It is a
            carefully framed point of access—one that preserves traces,
            explains relationships and remains honest about absence.
          </p>
        </section>

        <section
          id="method-ethics"
          className="content-section section-shell"
          aria-labelledby="ethics-title"
        >
          <div className="section-index" aria-hidden="true">
            05
          </div>
          <div className="section-heading">
            <p className="eyebrow">Project record · Method & ethics</p>
            <h2 id="ethics-title">Care is part of the archive</h2>
          </div>
          <div className="ethics-grid">
            <article>
              <span>01 / Method</span>
              <h3>Two anonymised interviews</h3>
              <p>
                The findings draw on two anonymised semi-structured interviews.
                The edited English transcripts removed filler, repetition and
                identifiable information before analysis.
              </p>
            </article>
            <article>
              <span>02 / Thematic analysis</span>
              <h3>Compare meaning across cases</h3>
              <p>
                The transcripts were coded by question and meaning unit.
                Repeated ideas were combined, while differences were retained.
                Five themes were selected for recurrence, relevance and
                explanatory contrast. Two interviews do not establish
                theoretical saturation.
              </p>
            </article>
            <article>
              <span>03 / Anonymity</span>
              <h3>Protect participants and places</h3>
              <p>
                The site does not publish shop names, addresses, logos,
                identifiable façades, customer photographs or other details
                that could reveal a participating business or person.
              </p>
            </article>
            <article>
              <span>04 / Consent</span>
              <h3>Keep participation understandable</h3>
              <p>
                Participants consented to the publication of selected,
                anonymised extracts. The public labels P01 and P02 avoid adding
                roles or identities beyond the agreed research record.
              </p>
            </article>
            <article>
              <span>05 / Representation</span>
              <h3>Avoid a single, frozen story</h3>
              <p>
                Cha chaan teng culture is varied and changing. The exhibition
                presents one situated case study rather than claiming to speak
                for every venue or community.
              </p>
            </article>
            <article>
              <span>06 / Data minimisation</span>
              <h3>Collect only what the project needs</h3>
              <p>
                Research material should be selected for a clear purpose,
                stored carefully and removed when it is no longer required.
                Public display is not the default.
              </p>
            </article>
          </div>

          <div className="sustainability-note">
            <div>
              <p className="eyebrow">Sustainable web note</p>
              <h3>Designed to remain light and legible</h3>
            </div>
            <ul>
              <li>No tracking or advertising</li>
              <li>Minimal imagery and no decorative video</li>
              <li>No client-side JavaScript for core reading</li>
              <li>Semantic structure, keyboard access and strong contrast</li>
            </ul>
          </div>
        </section>

        <section
          id="references"
          className="references-section section-shell"
          aria-labelledby="references-title"
        >
          <div className="section-index" aria-hidden="true">
            06
          </div>
          <div className="section-heading">
            <p className="eyebrow">Research record · References</p>
            <h2 id="references-title">References</h2>
          </div>
          <div className="references-copy">
            <p className="references-intro">
              Selected sources informing the project&apos;s cultural,
              methodological, ethical, accessibility, preservation and
              sustainability contexts.
            </p>
            <ol className="reference-list">
              <li>
                García-Santiago, L., &amp; Olvera-Lobo, M.-D. (2020). How
                accessibility guidelines are used in Spanish World Heritage
                websites: An exploratory study.{" "}
                <cite>Library Hi Tech, 39</cite>(1), 144–165.{" "}
                <a
                  href="https://doi.org/10.1108/LHT-05-2019-0113"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.1108/LHT-05-2019-0113
                </a>
              </li>
              <li>
                Harrison, H., Birks, M., Franklin, R. C., &amp; Mills, J.
                (2017). Case study research: Foundations and methodological
                orientations.{" "}
                <cite>
                  Forum Qualitative Sozialforschung / Forum: Qualitative Social
                  Research, 18
                </cite>
                (1), Article 19.{" "}
                <a
                  href="https://doi.org/10.17169/fqs-18.1.2655"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.17169/fqs-18.1.2655
                </a>
              </li>
              <li>
                Kelpšienė, I. (2021). Participatory heritage on social
                networking sites: The discussion of main theoretical concepts.{" "}
                <cite>Information &amp; Media, 91</cite>, 100–119.{" "}
                <a
                  href="https://doi.org/10.15388/Im.2021.91.54"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.15388/Im.2021.91.54
                </a>
              </li>
              <li>
                Leung, H. H., &amp; Lau, R. (2021). The potential of cultural
                exchange under the Belt and Road Initiative: A case study of
                Hong Kong style café (Cha Chaan Teng).{" "}
                <cite>Asian Journal of Social Science, 49</cite>(4), 207–214.{" "}
                <a
                  href="https://doi.org/10.1016/j.ajss.2021.09.011"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.1016/j.ajss.2021.09.011
                </a>
              </li>
              <li>
                Saunders, B., Kitzinger, J., &amp; Kitzinger, C. (2015).
                Anonymising interview data: Challenges and compromise in
                practice. <cite>Qualitative Research, 15</cite>(5), 616–632.{" "}
                <a
                  href="https://doi.org/10.1177/1468794114550439"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.1177/1468794114550439
                </a>
              </li>
              <li>
                Sewell, A., &amp; Huang, X. (2026). The semiotic construction
                of cha chaan teng tea cafés in Hong Kong: A geosemiotic and
                historical perspective.{" "}
                <cite>Linguistic Landscape: An International Journal, 12</cite>
                (3), 269–298.{" "}
                <a
                  href="https://doi.org/10.1075/ll.25031.sew"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.1075/ll.25031.sew
                </a>
              </li>
              <li>
                Sprout, B., &amp; Jordan, M. (2018). Distributed digital
                preservation: Preserving Open Journal Systems content in the
                PKP PN. <cite>Digital Library Perspectives, 34</cite>(4),
                246–261.{" "}
                <a
                  href="https://doi.org/10.1108/DLP-11-2017-0043"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://doi.org/10.1108/DLP-11-2017-0043
                </a>
              </li>
              <li>
                World Wide Web Consortium. (2026, July 2).{" "}
                <cite>Web sustainability guidelines (WSG)</cite> [W3C Group
                Note Draft].{" "}
                <a
                  href="https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260702/"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://www.w3.org/TR/2026/DNOTE-web-sustainability-guidelines-20260702/
                </a>
              </li>
              <li>
                Yin, R. K. (2018).{" "}
                <cite>
                  Case study research and applications: Design and methods
                </cite>{" "}
                (6th ed.). SAGE Publications.
              </li>
            </ol>
          </div>
        </section>

        <section className="closing-section">
          <div className="section-shell closing-grid">
            <div>
              <p className="eyebrow">End record · 07</p>
              <h2>Everyday heritage survives through use.</h2>
            </div>
            <div>
              <p>
                A website can carry selected traces into new contexts. It can
                invite attention, comparison and care. But the culture itself
                remains with the people who cook, serve, adapt, remember and
                return.
              </p>
              <a className="light-link" href="#top">
                Return to the beginning <span aria-hidden="true">↑</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell project-information">
          <div className="project-heading">
            <p className="eyebrow">Project information</p>
            <h2>Cha Chaan Teng: Everyday Heritage</h2>
          </div>
          <dl className="project-meta">
            <div>
              <dt>Researcher</dt>
              <dd>Yunxi Lei</dd>
            </div>
            <div>
              <dt>Programme</dt>
              <dd>MA Digital Arts &amp; Humanities</dd>
            </div>
            <div>
              <dt>Institution</dt>
              <dd>University College Cork</dd>
            </div>
            <div>
              <dt>Supervisor</dt>
              <dd>Orla Murphy</dd>
            </div>
            <div>
              <dt>Project year</dt>
              <dd>2026</dd>
            </div>
            <div>
              <dt>Dissertation</dt>
              <dd>
                Can a Digital Site Help Preserve and Promote Everyday Heritage?
              </dd>
            </div>
          </dl>
          <p className="footer-ethics">
            An anonymous, non-commercial research exhibition. No participating
            venue or individual is identified.
          </p>
        </div>
      </footer>
    </div>
  );
}
