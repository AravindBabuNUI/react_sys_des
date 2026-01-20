import {ApolloClient, HttpLink, InMemoryCache} from "@apollo/client"

export const client = new ApolloClient({
    link: new HttpLink({ uri: "https://rickandmortyapi.com/graphql" }),
    cache: new InMemoryCache({
        typePolicies: {
            Query: {
                fields: {
                    locations: {
                        merge(existing = [], incoming: []) {
                            return [...existing, ...incoming];
                        }
                    }
                }
            }
        }
    }),
})

export default client;