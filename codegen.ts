// codegen.ts
import { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  // 👇 CHANGE THIS LINE
  schema: 'https://rickandmortyapi.com/graphql', 
  
  documents: ['src/**/*.{ts,tsx}'],
  generates: {
    './src/gql/': {
      preset: 'client',
      plugins: []
    }
  },
  ignoreNoDocuments: true,
};

export default config;