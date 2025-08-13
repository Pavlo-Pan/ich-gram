import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import s from "../NavModal.module.scss";

export const RecommendedUsers = ({ recommendedUsers, withVersion, handleAddToSearch }) => (
  recommendedUsers.length > 0 && (
    <div className={s.recommend}>
      <h2>Recommended</h2>
      <div className={s.results}>
        {recommendedUsers.slice(0, 3).map((user) => (
          <Link
            key={user?._id}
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
    </div>
  )
);

RecommendedUsers.propTypes = {
  recommendedUsers: PropTypes.array,
  withVersion: PropTypes.func,
  handleAddToSearch: PropTypes.func,
};
