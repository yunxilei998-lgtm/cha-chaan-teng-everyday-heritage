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

export default function Home() {
  return (
    <div id="top" className="site-frame">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Everyday Heritage home">
            <span className="brand-mark" lang="zh-Hant" aria-hidden="true">
              茶餐廳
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
            <p className="eyebrow">MA Digital Humanities Project</p>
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
            <p className="prototype-status">
              <strong>Work in progress</strong>
              Public research prototype. Interview findings and approved
              anonymised extracts will be added after analysis and ethical
              review.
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
            <p className="record-chinese" lang="zh-Hant">
              茶餐廳
            </p>
            <div className="record-definition">
              <small>Cha chaan teng</small>
              <p>
                A Cantonese term commonly translated as “tea restaurant”,
                referring to Hong Kong-style cafés shaped by hybrid food,
                efficient service and the rhythms of everyday life.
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
                People may remember a cha chaan teng through a taste, a repeated
                order, a voice, a feeling of speed, or the comfort of knowing
                how the place works.
              </p>
              <p>
                These memories connect private experience to wider histories of
                migration, labour, adaptation and belonging. A digital
                exhibition can make such connections visible, but it must not
                expose the people who shared them.
              </p>
            </div>
            <aside className="transcript-boundary">
              <span>Research boundary · 04/A</span>
              <h3>No testimony has been invented for this prototype.</h3>
              <p>
                Any future participant excerpt should be used only with
                informed consent, carefully anonymised and reviewed for indirect
                identifiers. Curatorial interpretation must remain clearly
                separate from a person’s own words.
              </p>
            </aside>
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
              <span>01 / Anonymity</span>
              <h3>Protect participants and places</h3>
              <p>
                The site does not publish shop names, addresses, logos,
                identifiable façades, customer photographs or other details
                that could reveal a participating business or person.
              </p>
            </article>
            <article>
              <span>02 / Data minimisation</span>
              <h3>Collect only what the project needs</h3>
              <p>
                Research material should be selected for a clear purpose,
                stored carefully and removed when it is no longer required.
                Public display is not the default.
              </p>
            </article>
            <article>
              <span>03 / Representation</span>
              <h3>Avoid a single, frozen story</h3>
              <p>
                Cha chaan teng culture is varied and changing. The exhibition
                presents one situated case study rather than claiming to speak
                for every venue or community.
              </p>
            </article>
            <article>
              <span>04 / Consent</span>
              <h3>Keep participation understandable</h3>
              <p>
                People should know how their material may be used, what will be
                public, and how to raise concerns. Anonymisation does not
                replace informed consent.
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
        <div className="section-shell footer-grid">
          <p>
            <strong>Cha Chaan Teng: Everyday Heritage</strong>
            <span>MA Digital Humanities digital outcome · 2026</span>
          </p>
          <p>
            An anonymous, non-commercial research exhibition. No participating
            venue or individual is identified.
          </p>
        </div>
      </footer>
    </div>
  );
}
