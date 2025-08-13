import { api } from "../api";
import { userApi } from "../userApi";

export const postEndpoints = (builder) => ({
  getPost: builder.query({
    query: (postId) => `/post/${postId}`,
    providesTags: (result, error, postId) => [{ type: "Post", id: postId }],
    async onQueryStarted(postId, { dispatch }) {
      try {
        await dispatch(api.endpoints.getComments.initiate(postId));
      } catch (err) {
        console.error("Failed to load comments: ", err);
      }
    },
  }),
  getUserPosts: builder.query({
    query: (username) => `/post/get/${username}`,
    providesTags: ["UserPosts"],
  }),
  getRandomPosts: builder.query({
    query: (count) => `/post/get/random?count=${count}`,
  }),
  getFollowedPosts: builder.query({
    query: (page) => `/post/get/followed?page=${page}`,
    keepUnusedDataFor: 120,
  }),
  searchPosts: builder.query({
    query: () => `/post/search/get-posts`,
  }),
  createPost: builder.mutation({
    query: (post) => ({
      url: `/post/create`,
      method: "POST",
      body: post,
    }),
    invalidatesTags: ["UserPosts"],
    async onQueryStarted(postId, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        userApi.util.updateQueryData("getMe", void 0, (draft) => {
          draft.post_count += 1;
        })
      );
      try {
        await queryFulfilled;
      } catch {
        patchResult.undo();
      }
    },
  }),
  updatePost: builder.mutation({
    query: ({ postId, credentials }) => ({
      url: `/post/${postId}`,
      method: "PUT",
      body: credentials,
    }),
    invalidatesTags: (result, error, postId) => [{ type: "Post", id: postId }],
  }),
  deletePost: builder.mutation({
    query: (postId) => ({
      url: `/post/${postId}`,
      method: "DELETE",
      body: {},
    }),
    invalidatesTags: ["UserPosts"],
    async onQueryStarted(postId, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        userApi.util.updateQueryData("getMe", void 0, (draft) => {
          draft.post_count -= 1;
        })
      );
      try {
        await queryFulfilled;
      } catch {
        patchResult.undo();
      }
    },
  }),
  likePost: builder.mutation({
    query: (postId) => ({
      url: `/post/like/${postId}`,
      method: "POST",
      body: {},
    }),
    async onQueryStarted(postId, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        api.util.updateQueryData("getPost", postId, (draft) => {
          draft.like_count += 1;
          draft.isLikedByUser = !draft.isLikedByUser;
        })
      );
      try {
        await queryFulfilled;
      } catch {
        patchResult.undo();
      }
    },
  }),
  unlikePost: builder.mutation({
    query: (postId) => ({
      url: `/post/unlike/${postId}`,
      method: "DELETE",
      body: {},
    }),
    async onQueryStarted(postId, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        api.util.updateQueryData("getPost", postId, (draft) => {
          draft.like_count -= 1;
          draft.isLikedByUser = !draft.isLikedByUser;
        })
      );
      try {
        await queryFulfilled;
      } catch {
        patchResult.undo();
      }
    },
  }),
});

