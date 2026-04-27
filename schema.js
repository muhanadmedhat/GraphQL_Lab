export const typeDefs = `


  type User {
    id:ID!
    fullname: String!
    email: String!
    dob: String
  }

  type Article {
    id: ID!
    title: String!
    content: String!
    author: User
    comments: [Comment]!
  }

  type Comment {
    id:ID!
    title: String!
    content: String!
    article: Article
  }

  input ArticleInput{
    title: String!
    content: String!
    authorId: ID!
  }

  type Query {
    getArticles: [Article!]!
    getArticleById(id:ID!): Article!
  }

  type Mutation {
    createArticle(input:ArticleInput): Article 
  }

`
