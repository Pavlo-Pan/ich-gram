import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import s from "../NavModal.module.scss";

export const RecentSearches = ({ me, withVersion }) => (
  me?.search?.length > 0 && (
    <div className={s.recent}>
      <h2>Recent</h2>
      <div className={s.results}>
        {me.search.map((user) => (
          <Link
            key={user?._id}
            to={`/profile/${user?.username}`}
            className={s.result}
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

RecentSearches.propTypes = {
  me: PropTypes.object,
  withVersion: PropTypes.func,
};
