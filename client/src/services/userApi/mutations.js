import { api } from "../api";

export const userMutations = (builder) => ({
  addUserToSearch: builder.mutation({
    query: (credentials) => ({
      url: `/user/add-to-search`,
      method: "POST",
      body: { username: credentials },
    }),
    invalidatesTags: ["CurrentUser"],
  }),
  editProfile: builder.mutation({
    query: ({ username, credentials }) => ({
      url: `/user/${username}/edit`,
      method: "POST",
      body: credentials,
    }),
    invalidatesTags: ["CurrentUser"],
    async onQueryStarted(arg, { dispatch, queryFulfilled }) {
      try {
        await queryFulfilled;
        dispatch(api.endpoints.getMe.initiate());
      } catch (err) {
        console.error("Failed to update: ", err);
      }
    },
  }),
  followUser: builder.mutation({
    query: (username) => ({
      url: `/user/follow/${username}`,
      method: "POST",
      body: {},
    }),
    invalidatesTags: ["CurrentUser"],
    async onQueryStarted(username, { dispatch, queryFulfilled }) {
      const patchResults = [
        dispatch(
          api.util.updateQueryData("getUser", username, (draft) => {
            draft.isFollowedByOwner = !draft.isFollowedByOwner;
            draft.followers_count += 1;
          })
        ),
        dispatch(
          api.util.updateQueryData("getMe", username, (draft) => {
            draft.followings_count += 1;
          })
        ),
      ];
      try {
        await queryFulfilled;
      } catch (error) {
        console.error("Failed to follow user:", error);
        patchResults.forEach((patchResult) => patchResult.undo());
      }
    },
  }),
  unfollowUser: builder.mutation({
    query: (username) => ({
      url: `/user/unfollow/${username}`,
      method: "DELETE",
      body: {},
    }),
    invalidatesTags: ["CurrentUser"],
    async onQueryStarted(username, { dispatch, queryFulfilled }) {
      const patchResults = [
        dispatch(
          api.util.updateQueryData("getUser", username, (draft) => {
            draft.isFollowedByOwner = !draft.isFollowedByOwner;
            draft.followers_count -= 1;
          })
        ),
        dispatch(
          api.util.updateQueryData("getMe", null, (draft) => {
            draft.followings_count -= 1;
          })
        ),
      ];
      try {
        await queryFulfilled;
      } catch (error) {
        console.error("Failed to follow user:", error);
        patchResults.forEach((patchResult) => patchResult.undo());
      }
    },
  }),
  requestDeleteAccount: builder.mutation({
    query: (body) => ({
      url: `/user/delete`,
      method: "POST",
      body,
    }),
    invalidatesTags: ["CurrentUser"],
  }),
  cancelDeleteAccount: builder.mutation({
    query: () => ({
      url: `/user/cancel-delete`,
      method: "POST",
      body: {},
    }),
    invalidatesTags: ["CurrentUser"],
  }),
});

