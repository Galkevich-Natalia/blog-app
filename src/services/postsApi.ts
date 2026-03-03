import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Post, CreatePost, Comment } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
  }),

  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => "/posts",
    }),

    getPost: builder.query<Post, string | undefined>({
      query: (postId) => `/posts/${postId}`,
    }),

    getPostComments: builder.query<Comment[], string | undefined>({
      query: (postId) => `/posts/${postId}/comments`,
    }),

    createPost: builder.mutation<Post, CreatePost>({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),

      async onQueryStarted(newPost, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          postsApi.util.updateQueryData("getPosts", undefined, (draft) => {
            draft.unshift({ ...newPost, id: Date.now() });
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useGetPostCommentsQuery,
  useCreatePostMutation,
} = postsApi;
