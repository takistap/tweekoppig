const WP_GRAPHQL_URL = import.meta.env.WP_GRAPHQL_URL || 'https://tweekoppig.nl/graphql';
export const BUNNY_LIBRARY_ID = import.meta.env.PUBLIC_BUNNY_LIBRARY_ID || '';

// In-memory cache zodat dev-reloads en meerdere pagina's niet telkens 5s op WordPress wachten
const queryCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minuten

export async function fetchWP(query, variables = {}, options = {}) {
  const { bypassCache = false } = options;
  const cacheKey = JSON.stringify({ query, variables });
  const cached = queryCache.get(cacheKey);
  const skipCache = bypassCache || import.meta.env.WP_SKIP_CACHE === '1';

  if (!skipCache && cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const response = await fetch(WP_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = await response.json();

  if (json.errors) {
    console.error('GraphQL Fout:', JSON.stringify(json.errors, null, 2));
    throw new Error('Kon data niet ophalen uit WordPress');
  }

  queryCache.set(cacheKey, { data: json.data, timestamp: Date.now() });
  return json.data;
}

export function clearWpCache() {
  queryCache.clear();
}

export function getBunnyEmbedUrl(bunnyId, libraryId = BUNNY_LIBRARY_ID, options = {}) {
  const raw = (bunnyId || '').trim();
  const resolvedLibraryId = (libraryId || '').trim();
  if (!raw || !resolvedLibraryId) return '';

  const prefixed = raw.replace(/^bunny:/i, '');
  const urlMatch = prefixed.match(/(?:mediadelivery\.net|bunnycdn\.com)\/(?:embed|play)\/[^/]+\/([a-zA-Z0-9-]+)/i);
  const videoId = urlMatch?.[1] || (/^[a-zA-Z0-9_-]{6,}$/.test(prefixed) ? prefixed : '');
  if (!videoId) return '';

  const autoplay = options.autoplay ?? false;
  const muted = options.muted ?? false;
  const preload = options.preload ?? true;
  const responsive = options.responsive ?? true;

  return `https://player.mediadelivery.net/embed/${libraryId}/${videoId}?autoplay=${autoplay}&loop=false&muted=${muted}&preload=${preload}&responsive=${responsive}`;
}

const KLANTCASE_CARD_FIELDS = `
  title
  slug
  featuredImage {
    node {
      sourceUrl(size: LARGE)
      altText
    }
  }
  klantcaseFields {
    opdrachtgever
    opdrachtgeverMedewerker
    quote
    opdrachtgeverLogo {
      node {
        sourceUrl(size: MEDIUM)
      }
    }
    uitgelicht
    bunnyId
    projectUitleg
    uspIcons
    groteVideo
    groteIvory
    videostill {
      node {
        sourceUrl(size: LARGE)
      }
    }
    groteFoto {
      node {
        sourceUrl(size: LARGE)
      }
    }
  }
`;

export async function getAlleKlantcases() {
  const data = await fetchWP(`
    query GetAlleKlantcases {
      klantcases(first: 100, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          ${KLANTCASE_CARD_FIELDS}
        }
      }
    }
  `);

  return data?.klantcases?.nodes || [];
}

export async function getKlantcases(aantal = 6) {
  const alle = await getAlleKlantcases();
  return alle.slice(0, aantal);
}

export async function getUitgelichteKlantcases() {
  const alle = await getAlleKlantcases();
  return alle.filter((item) => Boolean(item.klantcaseFields?.uitgelicht));
}

export async function getAlleKlantquotes(existingCases = null) {
  const cases = existingCases || (await getAlleKlantcases());
  const seen = new Set();
  const quotes = [];

  for (const item of cases) {
    const fields = item.klantcaseFields || {};
    const quoteText = (fields.quote || '').trim();
    if (!quoteText || seen.has(quoteText)) continue;

    const rawClient = fields.opdrachtgever;
    const clientName = Array.isArray(rawClient) ? rawClient[0] : rawClient;
    const medewerker = (fields.opdrachtgeverMedewerker || '').trim();

    seen.add(quoteText);
    quotes.push({
      quote: quoteText,
      author: medewerker || clientName || '',
      slug: item.slug,
      caseTitle: item.title,
    });
  }

  return quotes;
}

export async function getAlleFaqs(options = {}) {
  try {
    const data = await fetchWP(
      `
      query GetAlleFaqs {
        fAQS(first: 200) {
          nodes {
            title
            faqFields {
              deVraag
              hetAntwoord
              dezeVraagGaatOver
              klantcaseArchief
              tonenOpDezePagina {
                nodes {
                  uri
                  ... on Page {
                    isFrontPage
                  }
                }
              }
            }
          }
        }
      }
    `,
      {},
      options
    );

    return data?.fAQS?.nodes || [];
  } catch (e) {
    console.warn('Alle FAQ query fout:', e.message);
    return [];
  }
}

export async function getFaqsVoorPagina(paginaUri = '/') {
  try {
    const alleFaqs = await getAlleFaqs();
    const targetClean = paginaUri.replace(/^\/|\/$/g, '');

    return alleFaqs.filter((faq) => {
      const paginas = faq.faqFields?.tonenOpDezePagina?.nodes || [];

      return paginas.some((p) => {
        if (!p) return false;
        if (targetClean === '' && (p.isFrontPage || p.uri === '/' || p.uri === '')) {
          return true;
        }
        const nodeClean = (p.uri || '').replace(/^\/|\/$/g, '');
        return nodeClean === targetClean;
      });
    });
  } catch (e) {
    console.warn('FAQ query fout:', e.message);
    return [];
  }
}

export async function getBlogPosts(aantal = 100) {
  try {
    const data = await fetchWP(
      `
      query GetBlogPosts($first: Int!) {
        posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
          nodes {
            title
            slug
            excerpt
            date
            featuredImage {
              node {
                sourceUrl(size: MEDIUM_LARGE)
                altText
              }
            }
          }
        }
      }
    `,
      { first: aantal }
    );

    return data?.posts?.nodes || [];
  } catch (e) {
    console.warn('Blog posts query fout:', e.message);
    return [];
  }
}

export async function getBlogPostBySlug(slug) {
  try {
    const data = await fetchWP(
      `
      query GetBlogPostBySlug($slug: ID!) {
        post(id: $slug, idType: SLUG) {
          title
          slug
          excerpt
          content
          date
          author {
            node {
              name
            }
          }
          featuredImage {
            node {
              sourceUrl(size: LARGE)
              altText
            }
          }
        }
      }
    `,
      { slug }
    );

    return data?.post || null;
  } catch (e) {
    console.warn('Single blog post query fout:', e.message);
    return null;
  }
}

export async function getKlantcaseBySlug(slug) {
  try {
    const data = await fetchWP(
      `
      query GetKlantcaseBySlug($slug: ID!) {
        klantcase(id: $slug, idType: SLUG) {
          title
          slug
          featuredImage {
            node {
              sourceUrl(size: LARGE)
              altText
            }
          }
          klantcaseFields {
            opdrachtgever
            opdrachtgeverMedewerker
            opdrachtgeverLogo {
              node {
                sourceUrl
              }
            }
            bunnyId
            groteIvory
            groteFoto {
              node {
                sourceUrl(size: LARGE)
                altText
              }
            }
            groteVideo
            videostill {
              node {
                sourceUrl(size: LARGE)
                altText
              }
            }
            uspIcons
            project
            projectUitleg
            oplossing
            team2k
            teamOpdrachtgever
            beeld1 {
              node {
                sourceUrl(size: LARGE)
                altText
              }
            }
            beeld2 {
              node {
                sourceUrl(size: LARGE)
                altText
              }
            }
            beeld3 {
              node {
                sourceUrl(size: LARGE)
                altText
              }
            }
            quote
            aanpakStappen {
              stap1 { stap1Titel stap1Uitleg }
              stap2 { stap2Titel stap2Uitleg }
              stap3 { stap3Titel stap3Uitleg }
              stap4 { stap4Titel stap4Uitleg }
              stap5 { stap5Titel stap5Uitleg }
              stap6 { stap6Titel stap6Uitleg }
              stap7 { stap7Titel stap7Uitleg }
              stap8 { stap8Titel stap8Uitleg }
            }
          }
        }
      }
    `,
      { slug }
    );

    return data?.klantcase || null;
  } catch (e) {
    console.warn('Single klantcase query fout:', e.message);
    return null;
  }
}
