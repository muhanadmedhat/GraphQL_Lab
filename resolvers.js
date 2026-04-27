import { articles, comments, users } from "./data.js";
import { GraphQLError } from 'graphql'

export const resolvers = {

  Query: {
    getArticles: (parent, args, context) => {
      return articles;
    },

    getArticleById: (parent, args, context) => {
      return articles.find((a) => a.id === args.id);
    }
  },

  Mutation: {
    createArticle: (parent, args, context) => {
      const { title, content, authorId } = args.input
      const newArticle = {
        id: String(articles.length + 1),
        title: title,
        content: content,
        authorId: authorId
      }
      articles.push(newArticle);
      return newArticle;
    }
  },

  Article: {
    author: (parent) => {
      return users.find((u) => u.id === parent.authorId)
    },
    comments: (parent) => {
      return comments.filter((c) => c.articleId === parent.id)
    }
  }

}
