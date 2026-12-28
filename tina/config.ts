import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

const achtergrondField = {
  type: "string" as const,
  name: "achtergrond",
  label: "Sectie achtergrond (kleurt de hele pagina mee)",
  options: [
    { label: "Standaard", value: "default" },
    { label: "Lavendel", value: "lavender" },
    { label: "Grijs", value: "gray" },
    { label: "Wit", value: "white" },
    { label: "Donker / Zwart", value: "dark" },
  ],
};

const headingSizeField = (name = "titelTag", label = "Heading grootte") => ({
  type: "string" as const,
  name,
  label,
  options: [
    { label: "Standaard voor dit blok", value: "default" },
    { label: "H1", value: "h1" },
    { label: "H2", value: "h2" },
    { label: "H3", value: "h3" },
    { label: "H4", value: "h4" },
    { label: "H5", value: "h5" },
  ],
});

const mediaFields = (imageLabel = "Afbeelding (via Tina / Git)") => [
  {
    type: "image" as const,
    name: "afbeelding",
    label: imageLabel,
  },
  {
    type: "string" as const,
    name: "wpMediaUrl",
    label: "WordPress / Externe Media URL (heeft voorrang indien ingevuld)",
    description:
      "Plak hier een URL uit WordPress of Bunny om dubbele opslag in Git te vermijden.",
  },
  {
    type: "string" as const,
    name: "alt",
    label: "Alt-tekst",
  },
];

const withLabel = (prefix: string, field = "titel") => ({
  itemProps: (item: Record<string, any>) => ({
    label: item?.[field] ? `${prefix}: ${item[field]}` : prefix,
  }),
});

// Herbruikbare lijst met roze diamantjes (inclusief doorgestreept aan/uit + optionele link)
const diamantLijstField = {
  type: "object" as const,
  name: "diamantLijst",
  label: "Optionele lijst met diamantjes",
  list: true,
  ui: {
    itemProps: (item: Record<string, any>) => ({
      label: item?.tekst
        ? `${item.doorgestreept ? "✗ " : "◆ "}${item.tekst}`
        : "Lijstitem",
    }),
  },
  fields: [
    { type: "string" as const, name: "tekst", label: "Tekst" },
    {
      type: "boolean" as const,
      name: "doorgestreept",
      label: "Doorgestreept? (bijv. geweest / afgerond)",
    },
    {
      type: "string" as const,
      name: "link",
      label: "Optionele link URL",
    },
  ],
};

const pageSectionsField = {
  type: "object" as const,
  name: "sections",
  label: "Pagina secties (herbruikbare bouwblokken)",
  list: true,
  templates: [
    // 1. HERO CAROUSEL
    {
      name: "heroCarousel",
      label: "Hero — Uitgelichte klantcases carrousel",
      ui: {
        itemProps: () => ({
          label: "Hero — Uitgelichte klantcases carrousel",
        }),
      },
      fields: [
        achtergrondField,
        {
          type: "boolean" as const,
          name: "toonCarrousel",
          label: "Toon hero carrousel?",
        },
      ],
    },

    // 2. HERO PAGE (Paginatitel + Intro)
    {
      name: "heroPage",
      label: "Header — Paginatitel & intro",
      ui: withLabel("Header — Paginatitel & intro", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Paginatitel" },
        headingSizeField("titelTag", "Titel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje achter eerste letter?",
        },
        {
          type: "rich-text" as const,
          name: "introRich",
          label: "Introtekst (WYSIWYG)",
        },
        {
                  type: "boolean" as const,
                  name: "toonLinkedIn",
                  label: "Toon LinkedIn-kaarten rechts?",
                },
                {
                  type: "object" as const,
                  name: "linkedinLinks",
                  label: "LinkedIn-kaarten",
                  list: true,
                  ui: {
                    itemProps: (item: Record<string, any>) => ({
                      label: item?.titel ? `LinkedIn: ${item.titel}` : "LinkedIn-item",
                    }),
                  },
                  fields: [
                    { type: "string" as const, name: "titel", label: "Titel (bijv. Floor – Createeg)" },
                    { type: "string" as const, name: "subtekst", label: "Subtekst (bijv. Volg Floor op LinkedIn)" },
                    { type: "string" as const, name: "url", label: "LinkedIn URL" },
                  ],
                },
      ],
    },

    // 3. INTRO SERVICES (Wie zijn wij + Dienstenlijst)
    {
      name: "introServices",
      label: "Intro — Twee kolommen kader & dienstenlijst",
      ui: withLabel("Intro — Kader & diensten", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Hoofdtitel" },
        headingSizeField("titelTag", "Hoofdtitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij hoofdtitel?",
        },
        { type: "string" as const, name: "kolom1Titel", label: "Kolom 1 roze titel" },
        headingSizeField("kolom1TitelTag", "Kolom 1 titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kolom1Tekst",
          label: "Kolom 1 tekst (WYSIWYG)",
        },
        { type: "string" as const, name: "kolom2Titel", label: "Kolom 2 roze titel" },
        headingSizeField("kolom2TitelTag", "Kolom 2 titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kolom2Tekst",
          label: "Kolom 2 tekst (WYSIWYG)",
        },
        {
          type: "string" as const,
          name: "helpenTitel",
          label: "Subtitel onderaan (bijv. Wij helpen je graag met...)",
        },
        headingSizeField("helpenTitelTag", "Subtitel heading grootte"),
        {
          type: "string" as const,
          name: "knopTekst",
          label: "Knoptekst (bijv. Plan een kennismaking)",
        },
        {
          type: "string" as const,
          name: "knopLink",
          label: "Knop URL (bijv. #kennismaking)",
        },
        {
          type: "string" as const,
          name: "diensten",
          label: "Diensten lijst",
          list: true,
        },
      ],
    },

    // 4. SPLIT DARK COLUMNS (Titel naast donker 2-koloms vlak)
    {
      name: "splitDarkColumns",
      label: "Kader — Titel naast donker 2-koloms vlak",
      ui: withLabel("Kader — 2-koloms vlak", "sectieTitel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "sectieTitel", label: "Hoofdkop" },
        headingSizeField("sectieTitelTag", "Hoofdkop heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij hoofdkop?",
        },
        {
          type: "string" as const,
          name: "positie",
          label: "Indeling",
          options: [
            { label: "Titel links, donker vlak rechts", value: "rechts" },
            { label: "Donker vlak links, titel rechts (gespiegeld)", value: "links" },
          ],
        },
        headingSizeField("kolomTitelTag", "Kolomkoppen heading grootte"),
        { type: "string" as const, name: "kolom1Titel", label: "Kolom 1 roze titel" },
        {
          type: "rich-text" as const,
          name: "kolom1Tekst",
          label: "Kolom 1 tekst (WYSIWYG)",
        },
        { type: "string" as const, name: "kolom2Titel", label: "Kolom 2 roze titel" },
        {
          type: "rich-text" as const,
          name: "kolom2Tekst",
          label: "Kolom 2 tekst (WYSIWYG)",
        },
      ],
    },

    // 5. CTA DARK CARD (Optionele sectiekop + Tekst/Diamantlijst/CTA links & Donkere kaart rechts)
    {
      name: "ctaDarkCard",
      label: "Kader — Tekst of lijst + knop naast donkere kaart",
      ui: {
        itemProps: (item: Record<string, any>) => ({
          label:
            item?.sectieTitel || item?.titel
              ? `Kader — Kaart: ${item.sectieTitel || item.titel}`
              : "Kader — Tekst of lijst naast donkere kaart",
        }),
      },
      fields: [
        achtergrondField,
        {
          type: "string" as const,
          name: "sectieTitel",
          label: "Optionele grote hoofdkop bovenaan (laat leeg indien niet nodig)",
        },
        headingSizeField("sectieTitelTag", "Grote hoofdkop heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij grote hoofdkop?",
        },
        { type: "string" as const, name: "titel", label: "Optionele kop links" },
        headingSizeField("titelTag", "Kop links heading grootte"),
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst links (WYSIWYG)",
        },
        diamantLijstField,
        {
          type: "string" as const,
          name: "afsluitRegel",
          label: "Optionele extra regel onder tekst / boven knop",
        },
        { type: "string" as const, name: "knopTekst", label: "Optionele knoptekst" },
        { type: "string" as const, name: "knopLink", label: "Optionele knop URL" },
        { type: "string" as const, name: "blokTitel", label: "Donkere kaart roze titel" },
        headingSizeField("blokTitelTag", "Donkere kaart titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "blokTekst",
          label: "Donkere kaart tekst (WYSIWYG)",
        },
      ],
    },

    // 6. ICON COLUMNS (Drie kolommen met icoon)
    {
      name: "iconColumns",
      label: "Content — Drie kolommen met icoon",
      ui: withLabel("Content — 3 kolommen", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Sectietitel" },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje achter eerste letter?",
        },
        headingSizeField("itemTitelTag", "Kolomtitel heading grootte"),
        {
          type: "object" as const,
          name: "items",
          label: "Kolommen (3 kolommen)",
          list: true,
          ui: withLabel("Kolom", "titel"),
          fields: [
            {
              type: "string" as const,
              name: "icoonUrl",
              label: "Icoon URL (bijv. uit WordPress media)",
            },
            { type: "image" as const, name: "icoonBestand", label: "Of lokaal icoon" },
            { type: "string" as const, name: "icoonAlt", label: "Icoon alt-tekst" },
            { type: "string" as const, name: "titel", label: "Titel" },
            {
              type: "rich-text" as const,
              name: "tekst",
              label: "Uitleg (WYSIWYG)",
            },
          ],
        },
      ],
    },

    // 7. NUMBERED STEPS (Genummerd stappenplan + optionele contrastkaart)
    {
      name: "numberedSteps",
      label: "Content — Genummerd stappenplan & kaart",
      ui: withLabel("Content — Stappenplan", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Sectietitel" },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij sectietitel?",
        },
        headingSizeField("stapTitelTag", "Stappen titel heading grootte"),
        {
          type: "object" as const,
          name: "stappen",
          label: "Stappen",
          list: true,
          ui: {
            itemProps: (item: Record<string, any>) => ({
              label: item?.titel
                ? `${item.nummer ? item.nummer + " — " : ""}${item.titel}`
                : "Stap",
            }),
          },
          fields: [
            { type: "string" as const, name: "nummer", label: "Nummer (bijv. 01)" },
            { type: "string" as const, name: "titel", label: "Titel" },
            {
              type: "rich-text" as const,
              name: "tekst",
              label: "Uitleg (WYSIWYG)",
            },
            { type: "string" as const, name: "knopTekst", label: "Optionele knoptekst" },
            { type: "string" as const, name: "knopLink", label: "Optionele knop URL" },
          ],
        },
        {
          type: "boolean" as const,
          name: "toonKaart",
          label: "Toon lichte contrastkaart rechtsonder?",
        },
        { type: "string" as const, name: "kaartTitel", label: "Contrastkaart roze titel" },
        headingSizeField("kaartTitelTag", "Contrastkaart titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kaartTekst",
          label: "Contrastkaart tekst (WYSIWYG)",
        },
      ],
    },

    // 8. QUOTE
    {
      name: "quote",
      label: "Content — Uitgelichte quote",
      ui: withLabel("Content — Quote", "quote"),
      fields: [
        achtergrondField,
        {
          type: "string" as const,
          name: "quote",
          label: "Quote tekst",
          ui: { component: "textarea" },
        },
        headingSizeField("quoteTag", "Quote tekst heading grootte"),
        {
          type: "string" as const,
          name: "auteur",
          label: "Auteur (bijv. - Floor, Tweekoppig -)",
        },
        {
          type: "string" as const,
          name: "quoteKleur",
          label: "Aanhalingstekens kleur",
          options: [
            { label: "Roze aanhalingstekens", value: "pink" },
            { label: "Zwarte aanhalingstekens", value: "black" },
          ],
        },
      ],
    },

    // 9. IMAGE CONTAINER
    {
      name: "imageContainer",
      label: "Media — Afbeelding in container",
      ui: withLabel("Media — Afbeelding", "alt"),
      fields: [
        achtergrondField,
        ...mediaFields("Afbeelding (via Tina / Git)"),
      ],
    },

    // 10. MEDIA SPLIT (50/50 Foto & Tekst + optionele diamantlijst & knop)
    {
      name: "mediaSplit",
      label: "Media — Foto & tekst (50/50 + optionele knop)",
      ui: withLabel("Media — Foto & tekst", "titel"),
      fields: [
        achtergrondField,
        {
          type: "string" as const,
          name: "positie",
          label: "Indeling",
          options: [
            { label: "Foto links tot midden, tekst rechts", value: "fotoLinks" },
            { label: "Tekst links, foto rechts tot midden", value: "fotoRechts" },
          ],
        },
        ...mediaFields("Foto (via Tina / Git)"),
        {
          type: "string" as const,
          name: "afbeeldingWeergave",
          label: "Afbeelding weergave",
          options: [
            {
              label: "Afbeelding passend (tekst bepaalt hoogte / foto niet afsnijden)",
              value: "passend",
            },
            {
              label: "Afbeelding vullend (vult het vlak / bijsnijden indien nodig)",
              value: "vullend",
            },
          ],
        },
        {
          type: "string" as const,
          name: "afbeeldingRatio",
          label: "Afbeelding verhouding (ratio)",
          options: [
            { label: "Volg teksthoogte (geen vaste ratio)", value: "auto" },
            { label: "1:1 (Vierkant)", value: "1:1" },
            { label: "16:9 (Breedbeeld)", value: "16:9" },
            { label: "4:5 (Staand)", value: "4:5" },
            { label: "3:2 (Klassiek fotoformaat)", value: "3:2" },
          ],
        },
        { type: "string" as const, name: "titel", label: "Titel" },
        headingSizeField("titelTag", "Titel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje achter eerste letter?",
        },
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst (WYSIWYG)",
        },
        diamantLijstField,
        { type: "string" as const, name: "knopTekst", label: "Optionele knoptekst" },
        { type: "string" as const, name: "knopLink", label: "Optionele knop URL" },
      ],
    },

    // 11. CASES GRID
    {
      name: "casesGrid",
      label: "Overzicht — Laatste klantcases grid",
      ui: {
        itemProps: (item: Record<string, any>) => ({
          label: `Overzicht — Klantcases grid (${item?.aantal || 6} items)`,
        }),
      },
      fields: [
        achtergrondField,
        { type: "number" as const, name: "aantal", label: "Aantal klantcases" },
      ],
    },

    // 12. PRICING COLUMNS (Nieuw voor o.a. Retainer)
    {
      name: "pricingColumns",
      label: "Conversie — Pricing columns (prijskaarten)",
      ui: {
        itemProps: (item: Record<string, any>) => ({
          label: item?.titel
            ? `Conversie — Pricing columns: ${item.titel}`
            : `Conversie — Pricing columns (${item?.kaarten?.length || 2} kaarten)`,
        }),
      },
      fields: [
        achtergrondField,
        {
          type: "string" as const,
          name: "titel",
          label: "Optionele sectietitel boven de kaarten",
        },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij sectietitel?",
        },
        headingSizeField("prijsTag", "Prijs heading grootte (standaard H3)"),
        {
          type: "object" as const,
          name: "kaarten",
          label: "Prijskaarten",
          list: true,
          ui: {
            itemProps: (item: Record<string, any>) => ({
              label: item?.prijs
                ? `${item.uitgelicht ? "★ " : ""}${item.prijs}${item.label ? " — " + item.label : ""}`
                : "Prijskaart",
            }),
          },
          fields: [
            {
              type: "string" as const,
              name: "label",
              label: "Optionele pakketnaam boven prijs",
            },
            {
              type: "string" as const,
              name: "prijs",
              label: "Prijs (bijv. €1.999,-)",
            },
            {
              type: "string" as const,
              name: "subtitel",
              label: "Subtitel onder prijs (bijv. excl. btw per maand...)",
            },
            {
              type: "rich-text" as const,
              name: "kenmerken",
              label: "Kenmerken / bullets (WYSIWYG)",
            },
            {
              type: "boolean" as const,
              name: "uitgelicht",
              label: "Uitgelichte kaart (met schaduw)?",
            },
            {
              type: "string" as const,
              name: "knopTekst",
              label: "Knoptekst",
            },
            {
              type: "string" as const,
              name: "knopLink",
              label: "Knop URL (bijv. #kennismaking)",
            },
            {
              type: "string" as const,
              name: "knopKleur",
              label: "Knopstijl",
              options: [
                { label: "Donker (standaard)", value: "dark" },
                { label: "Roze", value: "pink" },
              ],
            },
          ],
        },
      ],
    },

    // 13. APPOINTMENT CAL (Afspraak maken met Cal.com agenda)
    {
      name: "appointmentCal",
      label: "Conversie — Afspraak maken (Cal.com agenda)",
      ui: withLabel("Conversie — Afspraak maken", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Hoofdkop" },
        headingSizeField("titelTag", "Hoofdkop heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij hoofdkop?",
        },
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst links (WYSIWYG)",
        },
        {
          type: "string" as const,
          name: "disclaimerTitel",
          label: "Optionele subkop / disclaimer titel (bijv. De vette disclaimer)",
        },
        {
          type: "rich-text" as const,
          name: "disclaimerTekst",
          label: "Optionele disclaimer tekst (WYSIWYG)",
        },
        {
          type: "string" as const,
          name: "calLink",
          label: "Cal.com pad (bijv. tweekoppig/kennismaking)",
        },
      ],
    },

    // 14. CONTACT FORM
    {
      name: "contactForm",
      label: "Conversie — Kennismaken & formulier",
      ui: withLabel("Conversie — Formulier", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Titel" },
        headingSizeField("titelTag", "Titel heading grootte"),
        { type: "string" as const, name: "intro", label: "Subtitel (grijs)" },
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Uitleg (WYSIWYG)",
        },
      ],
    },

    // 15. FAQ LIST
    {
      name: "faqList",
      label: "Conversie — Veelgestelde vragen (FAQ)",
      ui: withLabel("Conversie — FAQ", "titel"),
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "FAQ Sectietitel" },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "string" as const,
          name: "paginaUri",
          label: "Pagina URI voor FAQ-filter (bijv. / of /retainer/)",
        },
      ],
    },

    // 16. FAQ GROUPED (Verzamelpagina gegroepeerd per thema)
        {
          name: "faqGrouped",
          label: "Overzicht — FAQ gegroepeerd per thema",
          ui: {
            itemProps: () => ({
              label: "Overzicht — FAQ gegroepeerd per thema",
            }),
          },
          fields: [
            achtergrondField,
            {
              type: "number" as const,
              name: "kolommen",
              label: "Aantal kolommen op desktop (2, 3 of 4)",
            },
            {
              type: "string" as const,
              name: "themaVolgorde",
              label: "Thema volgorde (optioneel, bijv. Videografie, Fotografie, Marketing)",
              list: true,
            },
          ],
        },
  ],
};

const standardPageFields = [
  { type: "string" as const, name: "seoTitle", label: "Paginatitel (SEO)" },
  {
    type: "string" as const,
    name: "seoDescription",
    label: "Meta omschrijving",
    ui: { component: "textarea" },
  },
  pageSectionsField,
];

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "home",
        label: "Homepagina",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        match: {
          include: "home",
        },
        fields: standardPageFields,
      },
      {
        name: "discoverysessie",
        label: "Discoverysessie pagina",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        match: {
          include: "discoverysessie",
        },
        fields: standardPageFields,
      },
      {
        name: "concept",
        label: "Concept pagina",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        match: {
          include: "concept",
        },
        fields: standardPageFields,
      },
      {
        name: "retainer",
        label: "Retainer pagina",
        path: "content/pages",
        format: "json",
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        match: {
          include: "retainer",
        },
        fields: standardPageFields,
      },
      {
              name: "overOns",
              label: "Over ons pagina",
              path: "content/pages",
              format: "json",
              ui: {
                allowedActions: {
                  create: false,
                  delete: false,
                },
              },
              match: {
                include: "over-ons",
              },
              fields: standardPageFields,
      },
      {
              name: "veelGesteldeVragen",
              label: "Veelgestelde vragen pagina",
              path: "content/pages",
              format: "json",
              ui: {
                allowedActions: {
                  create: false,
                  delete: false,
                },
              },
              match: {
                include: "veel-gestelde-vragen",
              },
              fields: standardPageFields,
      },
      {
              name: "contact",
              label: "Contact pagina",
              path: "content/pages",
              format: "json",
              ui: {
                allowedActions: {
                  create: false,
                  delete: false,
                },
              },
              match: {
                include: "contact",
              },
              fields: standardPageFields,
      },

    ],
  },
});
