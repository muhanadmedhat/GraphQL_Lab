import express from 'express'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'

import { typeDefs } from './schema.js'
import { resolvers } from './resolvers.js'

const app = express();
app.use(express.json());
const server = new ApolloServer({
  typeDefs,
  resolvers
})

await server.start();
app.use('/graphql', expressMiddleware(server))
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})
