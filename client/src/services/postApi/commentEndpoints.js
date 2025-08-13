import { createEntityAdapter } from "@reduxjs/toolkit";
import { api } from "../api";

export const commentsAdapter = createEntityAdapter({
  selectId: (comment) => comment._id,
});
export const initialState = commentsAdapter.getInitialState();

export const commentEndpoints = (builder) => ({
  addComment: builder.mutation({
    query: ({ postId, credentials }) => ({
      url: `/comment/add/${postId}`,
      method: "POST",
      body: credentials,
    }),
    async onQueryStarted({ postId }, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        api.util.updateQueryData("getPost", postId, (draft) => {
          draft.comment_count += 1;
        })
      );
      try {
        const { data: newComment } = await queryFulfilled;
        dispatch(
          api.util.updateQueryData("getComments", postId, (draft) => {
            draft.ids.unshift(newComment._id);
            draft.entities[newComment._id] = newComment;
          })
        );
      } catch (error) {
        patchResult.undo();
        console.error("Failed to add comment:", error);
      }
    },
  }),
  getComments: builder.query({
    query: (postId) => `/post/get/${postId}/comments`,
    transformResponse(response) {
      return commentsAdapter.addMany(
        commentsAdapter.getInitialState(),
        response
      );
    },
  }),
  likeComment: builder.mutation({
    query: ({ commentId }) => ({
      url: `/comment/like/${commentId}`,
      method: "POST",
      body: {},
    }),
    async onQueryStarted({ commentId, postId }, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        api.util.updateQueryData("getComments", postId, (draft) => {
          const comment = draft.entities[commentId];
          if (comment) {
            comment.like_count += 1;
            comment.isLikedByUser = true;
          }
        })
      );
      try {
        await queryFulfilled;
      } catch (error) {
        patchResult.undo();
        console.error("Error liking comment: ", error);
      }
    },
  }),
  unLikeComment: builder.mutation({
    query: ({ commentId }) => ({
      url: `/comment/unlike/${commentId}`,
      method: "DELETE",
      body: {},
    }),
    async onQueryStarted({ commentId, postId }, { dispatch, queryFulfilled }) {
      const patchResult = dispatch(
        api.util.updateQueryData("getComments", postId, (draft) => {
          const comment = draft.entities[commentId];
          if (comment) {
            comment.like_count -= 1;
            comment.isLikedByUser = false;
          }
        })
      );
      try {
        await queryFulfilled;
      } catch (error) {
        patchResult.undo();
        console.error("Error unliking comment: ", error);
      }
    },
  }),
  deleteComment: builder.mutation({
    query: ({ commentId }) => ({
      url: `/comment/${commentId}`,
      method: "DELETE",
      body: {},
    }),
    async onQueryStarted({ commentId, postId }, { dispatch, queryFulfilled }) {
      const patchResults = [
        dispatch(
          api.util.updateQueryData("getComments", postId, (draft) => {
            commentsAdapter.removeOne(draft, commentId);
          })
        ),
        dispatch(
          api.util.updateQueryData("getPost", postId, (draft) => {
            if (draft.comment_count > 0) {
              draft.comment_count -= 1;
            }
          })
        ),
      ];
      try {
        await queryFulfilled;
      } catch (error) {
        console.error("Failed to delete comment:", error);
        patchResults.forEach((patchResult) => patchResult.undo());
      }
    },
  }),
});

