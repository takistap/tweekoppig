const WP_GRAPHQL_URL = import.meta.env.WP_GRAPHQL_URL || 'https://tweekoppig.nl/graphql';

export async function fetchWP(query, variables = {}) {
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

  return json.data;
}

const KLANTCASE_CARD_FIELDS = `
  title
  slug
  featuredImage {
    node {
      sourceUrl
      altText
    }
  }
  klantcaseFields {
    opdrachtgever
    opdrachtgeverLogo {
      node {
        sourceUrl
      }
    }
    uitgelicht
    projectUitleg
    uspIcons
    groteVideo
    groteIvory
    videostill {
      node {
        sourceUrl
      }
    }
    groteFoto {
      node {
        sourceUrl
      }
    }
  }
`;

export async function getKlantcases(aantal = 6) {
  const data = await fetchWP(
    `
    query GetKlantcases($first: Int!) {
      klantcases(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          ${KLANTCASE_CARD_FIELDS}
        }
      }
    }
  `,
    { first: aantal }
  );

  return data?.klantcases?.nodes || [];
}

export async function getUitgelichteKlantcases() {
  const data = await fetchWP(`
    query GetUitgelichteKlantcases {
      klantcases(first: 30, where: { orderby: { field: DATE, order: DESC } }) {
        nodes {
          ${KLANTCASE_CARD_FIELDS}
        }
      }
    }
  `);

  const nodes = data?.klantcases?.nodes || [];
  return nodes.filter((item) => Boolean(item.klantcaseFields?.uitgelicht));
}

export async function getFaqsVoorPagina(paginaUri = '/') {
  try {
    const data = await fetchWP(`
      query GetFaqs {
        fAQS(first: 100) {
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
    `);

    const alleFaqs = data?.fAQS?.nodes || [];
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
