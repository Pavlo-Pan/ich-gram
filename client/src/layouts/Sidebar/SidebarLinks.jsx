import s from "../Layout.module.scss";
import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import Avatar from "react-avatar";
import equal from "deep-equal";
import HomeIcon from "../../components/icons/HomeIcon";
import HomeIconFill from "../../components/icons/HomeIconFill";
import SearchIcon from "../../components/icons/SearchIcon";
import SearchIconFill from "../../components/icons/SearchIconFill";
import ExploreIcon from "../../components/icons/ExploreIcon";
import ExploreIconFill from "../../components/icons/ExploreIconFill";
import MessagesIcon from "../../components/icons/MessagesIcon";
import MessagesIconFill from "../../components/icons/MessagesIconFill";
import NotificationsIcon from "../../components/icons/NotificationsIcon";
import NotificationsIconFill from "../../components/icons/NotificationsIconFill";
import CreateIcon from "../../components/icons/CreateIcon";
import { isProfileActive } from "../../utils/navUtils";

export const SidebarLinks = ({
  navState,
  setNavState,
  setIsNavModalOpen,
  unreadCount,
  user,
  profileImg,
}) => {
  return (
    <nav className={s.navigation}>
      <NavLink
        onClick={() => setNavState("h")}
        to="/"
        className={s.navLink}
      >
        {equal(navState, "h") ? (
          <HomeIconFill alt="home" />
        ) : (
          <HomeIcon alt="home" />
        )}
        <p className={equal(navState, "h") ? s.navActive : ""}>Home</p>
      </NavLink>
      <div
        className={s.navLink}
        onClick={() => {
          setNavState("s");
          setIsNavModalOpen(true);
        }}
      >
        {equal(navState, "s") ? (
          <SearchIconFill alt="search" />
        ) : (
          <SearchIcon alt="search" />
        )}
        <p className={equal(navState, "s") ? s.navActive : ""}>Search</p>
      </div>
      <NavLink
        to="/explore"
        className={s.navLink}
        onClick={() => setNavState("e")}
      >
        {equal(navState, "e") ? (
          <ExploreIconFill alt="explore" />
        ) : (
          <ExploreIcon alt="explore" />
        )}
        <p className={equal(navState, "e") ? s.navActive : ""}>Explore</p>
      </NavLink>
      <NavLink
        to="/messages"
        className={s.navLink}
        onClick={() => setNavState("m")}
      >
        <div className={s.iconWrapper}>
          {equal(navState, "m") ? (
            <MessagesIconFill alt="messages" />
          ) : (
            <MessagesIcon alt="messages" />
          )}
          {unreadCount > 0 && (
            <span className={s.unreadBadge}>{unreadCount}</span>
          )}
        </div>
        <p className={equal(navState, "m") ? s.navActive : ""}>Messages</p>
      </NavLink>
      <div
        onClick={() => {
          setNavState("n");
          setIsNavModalOpen(true);
        }}
        className={s.navLink}
      >
        {equal(navState, "n") ? (
          <NotificationsIconFill alt="notifications" />
        ) : (
          <NotificationsIcon alt="notifications" />
        )}
        <p className={equal(navState, "n") ? s.navActive : ""}>Notifications</p>
      </div>
      <div
        onClick={() => {
          setNavState("c");
          setIsNavModalOpen(true);
        }}
        className={s.navLink}
      >
        <CreateIcon alt="create" />
        <p>Create</p>
      </div>
      <NavLink
        to={`/profile/${user?.username}`}
        onClick={() => {
          window.scrollTo(0, 0);
          setNavState("p");
        }}
        className={({ isActive }) =>
          isProfileActive(navState, isActive) ? s.activeNavLink : s.navLink
        }
      >
        <Avatar key={profileImg} src={profileImg} size="24" round={true} />
        <p>Profile</p>
      </NavLink>
    </nav>
  );
};

SidebarLinks.propTypes = {
  navState: PropTypes.string.isRequired,
  setNavState: PropTypes.func.isRequired,
  setIsNavModalOpen: PropTypes.func.isRequired,
  unreadCount: PropTypes.number.isRequired,
  user: PropTypes.object,
  profileImg: PropTypes.string,
};

