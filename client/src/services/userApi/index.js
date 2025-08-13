import { api } from "../api";
import { userQueries } from "./queries";
import { userMutations } from "./mutations";

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    ...userQueries(builder),
    ...userMutations(builder),
  }),
});

export const {
  useGetMeQuery,
  useLazyGetMeQuery,
  useGetUserQuery,
  useLazyGetUserQuery,
  useGetUsersForSearchQuery,
  useGetRecommendedUsersQuery,
  useAddUserToSearchMutation,
  useEditProfileMutation,
  useFollowUserMutation,
  useUnfollowUserMutation,
  useRequestDeleteAccountMutation,
  useCancelDeleteAccountMutation,
} = userApi;

