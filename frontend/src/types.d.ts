export interface RegisterMutation {
  username: string;
  password: string;
  displayName: string;
}

export interface LoginMutation {
  username: string;
  password: string;
}

export interface User {
  _id: string;
  username: string;
  token: string;
  displayName: string;
  googleId?: string;
}

export interface ValidationError {
  errors: {
    [key: string]: {
      message: string;
      name: string;
    };
  };
  message: string;
  name: string;
  _message: string;
}

export interface GlobalError {
  error: string;
}

interface Comment {
  _id: string;
  author: Pick<User, "_id" | "displayName">;
  text: string;
}

interface CommentMutation {
  recipeId: string;
  text: string;
}

export interface IRecipe {
  _id: string;
  author: Pick<User, "_id" | "displayName">;
  title: string;
  recipe: string;
  image: string;
  comments: Comment[];
}

export interface RecipeInput {
  title: string;
  recipe: string;
  image: File | null;
}
