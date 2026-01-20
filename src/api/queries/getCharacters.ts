import { graphql } from '../../gql';

// ✅ UPDATE THE QUERY TO MATCH THE NEW API
export const GET_CHARACTERS = graphql(`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      results {
        id
        name
        image
      }
    }
  }
`);

