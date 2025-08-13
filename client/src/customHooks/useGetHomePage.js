import { useEffect, useState, useContext } from "react";
import {
  useLazyGetFollowedPostsQuery,
} from "../services/postApi";
import { useGetMeQuery } from "../services/userApi";
import { navContext } from "../context/navContext";

export const useGetHomePage = () => {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { data: user, isLoading } = useGetMeQuery();
  const { setNavState, setIsNavModalOpen } = useContext(navContext);

  const [
    fetchFollowedPosts,
    { isLoading: isLoadingF, isFetching: isFetchingF, error },
  ] = useLazyGetFollowedPostsQuery();

  const openSearch = () => {
    setNavState("s");
    setIsNavModalOpen(true);
  };

  const fetchPosts = async () => {
    try {
      const newPosts = await fetchFollowedPosts(page, {
        skip: posts.length > 0 && page === 1,
      }).unwrap();
      if (newPosts.length > 0) {
        setPosts((prevPosts) => [...prevPosts, ...newPosts]);
        setPage(page + 1);
        if (newPosts.length < 4) setHasMore(false);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
      setHasMore(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return {
    posts,
    hasMore,
    user,
    isLoading,
    fetchPosts,
    openSearch,
    isLoadingF,
    isFetchingF,
    error,
  };
};

