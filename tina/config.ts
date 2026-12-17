import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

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
          {
            type: "object",
            name: "wieZijnWij",
            label: "Sectie: Wie zijn wij",
            fields: [
              { type: "string", name: "titel", label: "Hoofdtitel" },
              { type: "string", name: "kolom1Titel", label: "Kolom 1 Titel" },
              {
                type: "string",
                name: "kolom1Tekst",
                label: "Kolom 1 Tekst",
                ui: { component: "textarea" },
              },
              { type: "string", name: "kolom2Titel", label: "Kolom 2 Titel" },
              {
                type: "string",
                name: "kolom2Tekst",
                label: "Kolom 2 Tekst",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "helpenTitel",
                label: "Subtitel (Wij helpen je graag met...)",
              },
              {
                type: "string",
                name: "diensten",
                label: "Diensten lijst",
                list: true,
              },
            ],
          },
          {
            type: "object",
            name: "route",
            label: "Sectie: De route",
            fields: [
              { type: "string", name: "titel", label: "Sectietitel" },
              {
                type: "object",
                name: "stappen",
                label: "Stappen (01 t/m 05)",
                list: true,
                fields: [
                  { type: "string", name: "nummer", label: "Nummer (bijv. 01)" },
                  { type: "string", name: "titel", label: "Titel" },
                  {
                    type: "string",
                    name: "tekst",
                    label: "Uitleg",
                    ui: { component: "textarea" },
                  },
                ],
              },
              { type: "string", name: "werkwijzeTitel", label: "Witte kaart titel" },
              {
                type: "string",
                name: "werkwijzeTekst",
                label: "Witte kaart tekst",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "groei",
            label: "Sectie: Groei in business",
            fields: [
              { type: "string", name: "titel", label: "Hoofdtitel" },
              { type: "string", name: "subtitel", label: "Linker subtitel" },
              {
                type: "string",
                name: "tekst",
                label: "Linker tekst",
                ui: { component: "textarea" },
              },
              { type: "string", name: "ctaLabel", label: "Knoptekst" },
              { type: "string", name: "kaartTitel", label: "Donkere kaart titel" },
              {
                type: "string",
                name: "kaartTekst",
                label: "Donkere kaart tekst",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "discoveryCta",
            label: "Sectie: Lavendel Discoverysessie CTA",
            fields: [
              { type: "string", name: "titel", label: "Titel" },
              {
                type: "string",
                name: "tekst",
                label: "Tekst",
                ui: { component: "textarea" },
              },
              { type: "string", name: "knopTekst", label: "Knoptekst" },
              { type: "string", name: "knopLink", label: "Knop URL" },
              { type: "image", name: "afbeelding", label: "Foto" },
            ],
          },
          {
            type: "object",
            name: "kennismaking",
            label: "Sectie: Plan jouw kennismaking (Cal.com)",
            fields: [
              { type: "string", name: "titel", label: "Titel" },
              { type: "string", name: "intro", label: "Korte intro (grijs)" },
              {
                type: "string",
                name: "tekst",
                label: "Uitleg",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "string",
            name: "faqTitel",
            label: "FAQ Sectietitel",
          },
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
          {
            type: "object",
            name: "sections",
            label: "Pagina secties (herbruikbare bouwblokken)",
            list: true,
            templates: [
              {
                name: "pageHeader",
                label: "Blok: Pagina header (Titel + Intro)",
                fields: [
                  { type: "string", name: "titel", label: "Titel" },
                  {
                    type: "string",
                    name: "intro",
                    label: "Introtekst",
                    ui: { component: "textarea" },
                  },
                ],
              },
              {
                name: "containerImage",
                label: "Blok: Afbeelding in container (niet schermvullend)",
                fields: [
                  { type: "image", name: "afbeelding", label: "Afbeelding" },
                  { type: "string", name: "alt", label: "Alt-tekst" },
                ],
              },
              {
                name: "titleTextDarkBox",
                label: "Blok: Titel, tekst & donker vlak",
                fields: [
                  { type: "string", name: "sectieTitel", label: "Hoofdkop (met diamant)" },
                  { type: "string", name: "subtitel", label: "Linker subtitel" },
                  {
                    type: "string",
                    name: "tekst",
                    label: "Linker tekst",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "afsluitRegel", label: "Regel onder tekst" },
                  { type: "string", name: "blokTitel", label: "Donker vlak roze titel" },
                  {
                    type: "string",
                    name: "blokTekst",
                    label: "Donker vlak tekst",
                    ui: { component: "textarea" },
                  },
                ],
              },
              {
                name: "stepsDarkSection",
                label: "Blok: Donkere sectie met stappen & CTA's",
                fields: [
                  { type: "string", name: "titel", label: "Sectietitel" },
                  {
                    type: "object",
                    name: "stappen",
                    label: "Stappen",
                    list: true,
                    fields: [
                      { type: "string", name: "nummer", label: "Nummer (bijv. 01)" },
                      { type: "string", name: "titel", label: "Titel" },
                      {
                        type: "string",
                        name: "tekst",
                        label: "Uitleg",
                        ui: { component: "textarea" },
                      },
                      { type: "string", name: "knopTekst", label: "Optionele knoptekst" },
                      { type: "string", name: "knopLink", label: "Optionele knop URL" },
                    ],
                  },
                  {
                    type: "boolean",
                    name: "toonKaart",
                    label: "Toon contrastkaart (bijv. Investering)?",
                  },
                  { type: "string", name: "kaartTitel", label: "Contrastkaart titel" },
                  {
                    type: "string",
                    name: "kaartTekst",
                    label: "Contrastkaart tekst",
                    ui: { component: "textarea" },
                  },
                ],
              },
              {
                name: "quoteBlock",
                label: "Blok: Losse quote",
                fields: [
                  {
                    type: "string",
                    name: "quote",
                    label: "Quote tekst",
                    ui: { component: "textarea" },
                  },
                  { type: "string", name: "auteur", label: "Auteur (bijv. - Floor, Tweekoppig -)" },
                  {
                    type: "string",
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
                label: "Blok: Foto & tekst (gespiegeld mogelijk)",
                fields: [
                  {
                    type: "string",
                    name: "positie",
                    label: "Indeling",
                    options: [
                      { label: "Foto links, tekst rechts", value: "fotoLinks" },
                      { label: "Foto rechts, tekst links", value: "fotoRechts" },
                    ],
                  },
                  { type: "image", name: "afbeelding", label: "Afbeelding" },
                  { type: "string", name: "alt", label: "Alt-tekst" },
                  { type: "string", name: "titel", label: "Titel" },
                  {
                    type: "string",
                    name: "tekst",
                    label: "Tekst (meerdere alinea's via lege regel)",
                    ui: { component: "textarea" },
                  },
                ],
              },
              {
                name: "contactSection",
                label: "Blok: Kennismaken via webformulier",
                fields: [
                  { type: "string", name: "titel", label: "Titel" },
                  { type: "string", name: "intro", label: "Subtitel (grijs)" },
                  {
                    type: "string",
                    name: "tekst",
                    label: "Uitleg",
                    ui: { component: "textarea" },
                  },
                ],
              },
              {
                name: "faqSection",
                label: "Blok: FAQ's (altijd witte achtergrond)",
                fields: [
                  { type: "string", name: "titel", label: "FAQ Sectietitel" },
                  {
                    type: "string",
                    name: "paginaUri",
                    label: "Pagina URI voor FAQ-filter (bijv. /discoverysessie/)",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
});
