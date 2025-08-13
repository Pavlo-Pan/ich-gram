import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import s from "../NavModal.module.scss";

export const SearchResults = ({ matchingUsers, withVersion, handleAddToSearch }) => (
  <div className={s.results}>
    {matchingUsers?.length > 0 &&
      matchingUsers.map((user) => (
        <Link
          key={user._id}
          to={`/profile/${user?.username}`}
          className={s.result}
          onClick={() => handleAddToSearch(user)}
        >
          <Avatar
            key={withVersion(user)}
            src={withVersion(user)}
            size="38"
            round={true}
          />
          <p>{user?.username}</p>
        </Link>
      ))}
  </div>
);

SearchResults.propTypes = {
  matchingUsers: PropTypes.array,
  withVersion: PropTypes.func,
  handleAddToSearch: PropTypes.func,
};
