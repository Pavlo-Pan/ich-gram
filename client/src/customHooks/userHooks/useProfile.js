import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetMeQuery,
  useGetUserQuery,
  useFollowUserMutation,
  useUnfollowUserMutation,
} from "../../services/userApi";
import { useGetUserPostsQuery } from "../../services/postApi";
import { useLogoutMutation } from "../../services/api";
import { useDispatch } from "react-redux";
import { chatApi } from "../../services/chatApi";

export const useProfile = () => {
  const { username } = useParams();
  const {
    data: me,
    isLoading: isLoadingMe,
    isFetching: isFetchingMe,
    error: errorMe,
  } = useGetMeQuery();
  const {
    data: userData,
    isLoading: isLoadingUser,
    isFetching: isFetchingUser,
    error: errorUser,
  } = useGetUserQuery(username, {
    skip: !username || username === me?.username,
  });
  const {
    data: posts,
    isLoading: isLoadingPosts,
    isFetching: isFetchingPosts,
    error: errorPosts,
  } = useGetUserPostsQuery(username);

  const isMobile = window.innerWidth <= 768;

  const isOwner = me?.username === username;
  const user = isOwner ? me : userData;

  const [page, setPage] = useState(1);
  const postsPerPage = isMobile ? 4 : 12;
  const [displayedPosts, setDisplayedPosts] = useState([]);

  const [followUser] = useFollowUserMutation();
  const [unfollowUser] = useUnfollowUserMutation();
  const [logout] = useLogoutMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (posts?.length) {
      const newPosts = posts?.slice(0, postsPerPage);
      setDisplayedPosts(newPosts);
      setHasMore(newPosts.length < posts.length);
    }
  }, [posts, postsPerPage]);

  const fetchMoreData = () => {
    const nextPosts = posts.slice(
      page * postsPerPage,
      (page + 1) * postsPerPage
    );

    if (nextPosts.length === 0) {
      setHasMore(false);
      return;
    }

    setDisplayedPosts((prev) => [...prev, ...nextPosts]);
    setPage((prev) => prev + 1);
  };

  const handleFollowClick = async () => {
    try {
      user?.isFollowedByOwner
        ? await unfollowUser(user.username).unwrap()
        : await followUser(user.username).unwrap();
    } catch (error) {
      console.error("Error following/unfollowing user:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      navigate("/login");
    } catch (error) {
      console.error("Error logging out user: ", error);
    }
  };

  const handlePrefetchChat = (username) => {
    dispatch(chatApi.util.prefetch("getChatInfo", username, { force: true }));
  };

  return {
    user,
    posts,
    displayedPosts,
    isLoadingMe,
    isLoadingUser,
    isLoadingPosts,
    isFetchingMe,
    isFetchingPosts,
    isFetchingUser,
    errorMe,
    errorPosts,
    errorUser,
    fetchMoreData,
    handleFollowClick,
    handleLogout,
    handlePrefetchChat,
    hasMore,
  };
};
