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
    label: "WordPress Media URL (heeft voorrang indien ingevuld)",
    description:
      "Plak hier een URL uit de WordPress-mediabibliotheek om dubbele opslag in Git te vermijden.",
  },
  {
    type: "string" as const,
    name: "alt",
    label: "Alt-tekst",
  },
];

const pageSectionsField = {
  type: "object" as const,
  name: "sections",
  label: "Pagina secties (herbruikbare bouwblokken)",
  list: true,
  templates: [
    {
      name: "homeHeroCarousel",
      label: "Home blok: Hero carrousel (uitgelichte klantcases)",
      fields: [
        achtergrondField,
        {
          type: "boolean" as const,
          name: "toonCarrousel",
          label: "Toon hero carrousel?",
        },
      ],
    },
    {
      name: "homeWieZijnWij",
      label: "Home blok: Wie zijn wij & diensten",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Hoofdtitel" },
        headingSizeField("titelTag", "Hoofdtitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij hoofdtitel?",
        },
        { type: "string" as const, name: "kolom1Titel", label: "Kolom 1 titel" },
        headingSizeField("kolom1TitelTag", "Kolom 1 titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kolom1Tekst",
          label: "Kolom 1 tekst (WYSIWYG)",
        },
        { type: "string" as const, name: "kolom2Titel", label: "Kolom 2 titel" },
        headingSizeField("kolom2TitelTag", "Kolom 2 titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kolom2Tekst",
          label: "Kolom 2 tekst (WYSIWYG)",
        },
        {
          type: "string" as const,
          name: "helpenTitel",
          label: "Subtitel (Wij helpen je graag met...)",
        },
        headingSizeField("helpenTitelTag", "Subtitel heading grootte"),
        {
          type: "string" as const,
          name: "diensten",
          label: "Diensten lijst",
          list: true,
        },
      ],
    },
    {
      name: "homeRoute",
      label: "Home blok: De route (stappen + werkwijze kaart)",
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
          label: "Stappen (01 t/m 05)",
          list: true,
          fields: [
            { type: "string" as const, name: "nummer", label: "Nummer (bijv. 01)" },
            { type: "string" as const, name: "titel", label: "Titel" },
            {
              type: "rich-text" as const,
              name: "tekst",
              label: "Uitleg (WYSIWYG)",
            },
          ],
        },
        { type: "string" as const, name: "werkwijzeTitel", label: "Witte kaart titel" },
        headingSizeField("werkwijzeTitelTag", "Witte kaart titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "werkwijzeTekst",
          label: "Witte kaart tekst (WYSIWYG)",
        },
      ],
    },
    {
      name: "homeKlantcases",
      label: "Home blok: Laatste 6 klantcases",
      fields: [
        achtergrondField,
        { type: "number" as const, name: "aantal", label: "Aantal klantcases" },
      ],
    },
    {
      name: "homeGroei",
      label: "Home blok: Groei in business",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Hoofdtitel" },
        headingSizeField("titelTag", "Hoofdtitel heading grootte"),
        {
          type: "boolean" as const,
          name: "diamantje",
          label: "Diamantje bij hoofdtitel?",
        },
        { type: "string" as const, name: "subtitel", label: "Linker subtitel" },
        headingSizeField("subtitelTag", "Linker subtitel heading grootte"),
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Linker tekst (WYSIWYG)",
        },
        { type: "string" as const, name: "ctaLabel", label: "Knoptekst" },
        { type: "string" as const, name: "kaartTitel", label: "Donkere kaart titel" },
        headingSizeField("kaartTitelTag", "Donkere kaart titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "kaartTekst",
          label: "Donkere kaart tekst (WYSIWYG)",
        },
      ],
    },
    {
      name: "homeDiscoveryCta",
      label: "Home blok: Discoverysessie CTA",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Titel" },
        headingSizeField("titelTag", "Titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst (WYSIWYG)",
        },
        { type: "string" as const, name: "knopTekst", label: "Knoptekst" },
        { type: "string" as const, name: "knopLink", label: "Knop URL" },
        ...mediaFields("Foto (via Tina / Git)"),
      ],
    },
    {
      name: "pageHeader",
      label: "Blok: Pagina header (Titel + Intro)",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Titel" },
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
      ],
    },
    {
      name: "containerImage",
      label: "Blok: Afbeelding in container (niet schermvullend)",
      fields: [
        achtergrondField,
        ...mediaFields("Afbeelding (via Tina / Git)"),
      ],
    },
    {
      name: "threeColumnFeatures",
      label: "Blok: Drie-koloms lijst met icoontjes",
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
    {
      name: "titleTextDarkBox",
      label: "Blok: Titel & donker vlak met 2 kolommen (gespiegeld mogelijk)",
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
    {
      name: "ctaDarkBox",
      label: "Blok: Tekst + CTA-knop links & donker vlak rechts",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Kop links" },
        headingSizeField("titelTag", "Kop links heading grootte"),
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst links (WYSIWYG)",
        },
        { type: "string" as const, name: "afsluitRegel", label: "Regel boven knop" },
        { type: "string" as const, name: "knopTekst", label: "Knoptekst" },
        { type: "string" as const, name: "knopLink", label: "Knop URL" },
        { type: "string" as const, name: "blokTitel", label: "Donker vlak roze titel" },
        headingSizeField("blokTitelTag", "Donker vlak titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "blokTekst",
          label: "Donker vlak tekst (WYSIWYG)",
        },
      ],
    },
    {
      name: "stepsDarkSection",
      label: "Blok: Sectie met stappen & CTA's",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "Sectietitel" },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "object" as const,
          name: "stappen",
          label: "Stappen",
          list: true,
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
          label: "Toon contrastkaart (bijv. Investering)?",
        },
        { type: "string" as const, name: "kaartTitel", label: "Contrastkaart titel" },
        {
          type: "rich-text" as const,
          name: "kaartTekst",
          label: "Contrastkaart tekst (WYSIWYG)",
        },
      ],
    },
    {
      name: "quoteBlock",
      label: "Blok: Losse quote",
      fields: [
        achtergrondField,
        {
          type: "string" as const,
          name: "quote",
          label: "Quote tekst",
          ui: { component: "textarea" },
        },
        headingSizeField("quoteTag", "Quote tekst heading grootte"),
        { type: "string" as const, name: "auteur", label: "Auteur (bijv. - Floor, Tweekoppig -)" },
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
    {
      name: "mediaTextSplit",
      label: "Blok: Foto & tekst (volle breedte, gespiegeld & achtergrond)",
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
        { type: "string" as const, name: "titel", label: "Titel" },
        headingSizeField("titelTag", "Titel heading grootte"),
        {
          type: "rich-text" as const,
          name: "tekst",
          label: "Tekst (WYSIWYG)",
        },
      ],
    },
    {
      name: "contactSection",
      label: "Blok: Kennismaken via webformulier",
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
    {
      name: "faqSection",
      label: "Blok: FAQ's",
      fields: [
        achtergrondField,
        { type: "string" as const, name: "titel", label: "FAQ Sectietitel" },
        headingSizeField("titelTag", "Sectietitel heading grootte"),
        {
          type: "string" as const,
          name: "paginaUri",
          label: "Pagina URI voor FAQ-filter (bijv. /concept/)",
        },
      ],
    },
  ],
};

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
        fields: [
          { type: "string", name: "seoTitle", label: "Paginatitel (SEO)" },
          {
            type: "string",
            name: "seoDescription",
            label: "Meta omschrijving",
            ui: { component: "textarea" },
          },
          pageSectionsField,
        ],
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
        fields: [
          { type: "string", name: "seoTitle", label: "Paginatitel (SEO)" },
          {
            type: "string",
            name: "seoDescription",
            label: "Meta omschrijving",
            ui: { component: "textarea" },
          },
          pageSectionsField,
        ],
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
        fields: [
          { type: "string", name: "seoTitle", label: "Paginatitel (SEO)" },
          {
            type: "string",
            name: "seoDescription",
            label: "Meta omschrijving",
            ui: { component: "textarea" },
          },
          pageSectionsField,
        ],
      },
    ],
  },
});
