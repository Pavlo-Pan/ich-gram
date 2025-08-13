export const userQueries = (builder) => ({
  getMe: builder.query({
    query: () => `/user/get/me`,
    providesTags: ["CurrentUser"],
    keepUnusedDataFor: 120,
  }),
  getUser: builder.query({
    query: (username) => `/user/${username}`,
    providesTags: ["User"],
  }),
  getUsersForSearch: builder.query({
    query: () => `/user`,
  }),
  getRecommendedUsers: builder.query({
    query: () => `/user/recommend/users`,
  }),
});

