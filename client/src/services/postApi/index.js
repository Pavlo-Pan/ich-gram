import { api } from "../api";
import { postEndpoints } from "./postEndpoints";
import {
  commentEndpoints,
  commentsAdapter,
  initialState,
} from "./commentEndpoints";

export { commentsAdapter, initialState };

export const postApi = api.injectEndpoints({
  endpoints: (builder) => ({
    ...postEndpoints(builder),
    ...commentEndpoints(builder),
  }),
});

export const {
  useGetPostQuery,
  useLazyGetPostQuery,
  useGetUserPostsQuery,
  useGetRandomPostsQuery,
  useLazyGetRandomPostsQuery,
  useGetFollowedPostsQuery,
  useLazyGetFollowedPostsQuery,
  useSearchPostsQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
  useLikePostMutation,
  useUnlikePostMutation,
  useAddCommentMutation,
  useGetCommentsQuery,
  useLikeCommentMutation,
  useUnLikeCommentMutation,
  useDeleteCommentMutation,
} = postApi;

