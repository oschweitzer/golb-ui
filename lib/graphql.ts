import { gql, type TypedDocumentNode } from "@apollo/client";

export type Author = { id: string; name: string; email: string };

export type ArticleSummary = {
  id: string;
  title: string;
  content: string | null;
  author: Author | null;
};

type AuthPayload = { token: string; user: Author };

type ArticlesData = { articles: { articles: ArticleSummary[]; count: number } };
type ArticlesVariables = {
  filter?: string;
  skip?: number;
  take?: number;
  orderBy?: { title?: "asc" | "desc"; createdAt?: "asc" | "desc" };
};

export const ARTICLES: TypedDocumentNode<ArticlesData, ArticlesVariables> = gql`
  query Articles($filter: String, $skip: Int, $take: Int, $orderBy: ArticleOrderByInput) {
    articles(filter: $filter, skip: $skip, take: $take, orderBy: $orderBy) {
      articles {
        id
        title
        content
        author {
          id
          name
          email
        }
      }
      count
    }
  }
`;

export const CREATE_ARTICLE: TypedDocumentNode<
  { postArticle: ArticleSummary },
  { title: string; content: string; author: { email: string } }
> = gql`
  mutation CreateArticle($title: String!, $content: String!, $author: UserInput!) {
    postArticle(title: $title, content: $content, author: $author) {
      id
      title
      content
      author {
        id
        name
      }
    }
  }
`;

export const LOGIN: TypedDocumentNode<
  { login: AuthPayload | null },
  { email: string; password: string }
> = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;

export const SIGN_UP: TypedDocumentNode<
  { signup: AuthPayload | null },
  { name: string; email: string; password: string }
> = gql`
  mutation SignUp($name: String!, $password: String!, $email: String!) {
    signup(name: $name, password: $password, email: $email) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;
