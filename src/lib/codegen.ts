import * as dotenv from 'dotenv';
import type { CodegenConfig } from '@graphql-codegen/cli';
dotenv.config(); // ← carrega as variáveis do .env

const codegenConfig: CodegenConfig = {
  schema: `${process.env.NEXT_PUBLIC_API_URL}/graphql`,
  documents: ['src/**/*.tsx'],
  ignoreNoDocuments: true,
  generates: {
    './src/gql/': {
      preset: 'client',
      plugins: [],
    },
  }
}

export default codegenConfig;