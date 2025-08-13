import s from "../NavModal.module.scss";
import SearchClean from "../../icons/SearchClean";
import { closeLeft } from "../../../assets";
import {
  useGetMeQuery,
  useGetUsersForSearchQuery,
  useAddUserToSearchMutation,
  useGetRecommendedUsersQuery,
} from "../../../services/userApi";
import { useState } from "react";
import PropTypes from "prop-types";
import { SearchResults } from "./SearchResults";
import { RecentSearches } from "./RecentSearches";
import { RecommendedUsers } from "./RecommendedUsers";

export const Search = ({ closeModal }) => {
  const { data: me } = useGetMeQuery();

  const {
    data: users,
    isLoading,
    isFetching,

    error,
  } = useGetUsersForSearchQuery();

  const [addToSearch] = useAddUserToSearchMutation();
  const { data: recommendedUsers = [] } = useGetRecommendedUsersQuery();

  const [matchingUsers, setMatchingUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e) => {
    setSearchInput(e.target.value);
    if (e.target.value?.length < 1) {
      setMatchingUsers([]);
      return;
    }
    if (users.length === 0) return;
    const regex = new RegExp(e.target.value, "i");
    const filtered = users.filter((user) => regex.test(user.username));
    setMatchingUsers(filtered);
  };

  const handleAddToSearch = async (user) => {
    try {
      await addToSearch(user.username).unwrap();
    } catch (error) {
      console.error("Error adding user to search: ", error);
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (isFetching) return <p>Loading...</p>;
  if (error) return <p>Something went wrong...</p>;

  const avatarVersion = localStorage.getItem("avatarVersion");
  const withVersion = (u) =>
    u.username === me?.username
      ? `${u.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
      : u.profile_image;

  return (
    <div className={s.search}>
      <img
        className={s.closeModalBtn}
        onClick={closeModal}
        src={closeLeft}
        alt=""
      />
      <h1>Search</h1>
      <form className={s.searchForm}>
        <input
          value={searchInput}
          onChange={(e) => handleSearch(e)}
          className={s.searchInput}
          placeholder="Search"
          type="text"
        />
        <SearchClean
          className={s.searchReset}
          alt="remove search value"
          onClick={() => {
            setSearchInput("");
            setMatchingUsers([]);
          }}
        />
      </form>
      <div className={s.searchResults}>
        <SearchResults
          matchingUsers={matchingUsers}
          withVersion={withVersion}
          handleAddToSearch={handleAddToSearch}
        />
        {!searchInput && (
          <>
            <RecentSearches me={me} withVersion={withVersion} />
            <RecommendedUsers
              recommendedUsers={recommendedUsers}
              withVersion={withVersion}
              handleAddToSearch={handleAddToSearch}
            />
          </>
        )}
      </div>
    </div>
  );
};

Search.propTypes = {
  closeModal: PropTypes.func,
};
