const API_URL = import.meta.env.WP_GRAPHQL_URL || 'https://tweekoppig.nl/graphql';

export async function fetchWP(query, variables = {}) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  const json = await response.json();

  if (json.errors) {
    console.error('GraphQL Fout:', json.errors);
    throw new Error('Kon data niet ophalen uit WordPress');
  }

  return json.data;
}

export async function getKlantcases(aantal = 6) {
  const data = await fetchWP(`
    query GetKlantcases($first: Int!) {
      klantcases(first: $first) {
        nodes {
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
            uitgelicht
          }
        }
      }
    }
  `, { first: aantal });

  return data.klantcases.nodes;
}
