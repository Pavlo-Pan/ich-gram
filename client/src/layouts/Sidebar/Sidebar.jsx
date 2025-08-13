import s from "../Layout.module.scss";
import { useContext } from "react";
import { navContext } from "../../context/navContext";
import { useGetMeQuery } from "../../services/userApi";
import { useGetUserChatsQuery } from "../../services/chatApi";
import SidebarSkeleton from "../../components/Skeletons/SidebarSkeleton";
import LogoMain from "../../components/logos/LogoMain";
import { SidebarLinks } from "./SidebarLinks";

export const SideBar = () => {
  const { navState, setNavState, setIsNavModalOpen } = useContext(navContext);
  const { data: user, isLoading } = useGetMeQuery();
  const { data: chats } = useGetUserChatsQuery();

  if (isLoading) return <SidebarSkeleton />;

  const avatarVersion = localStorage.getItem("avatarVersion");
  const profileImg = user?.profile_image
    ? `${user.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
    : undefined;

  const unreadCount = (chats || []).reduce((acc, chat) => {
    const lastMessageAuthor = chat?.last_message?.author?.username;
    if (!lastMessageAuthor) return acc;
    return lastMessageAuthor !== user?.username ? acc + 1 : acc;
  }, 0);

  return (
    <div className={s.nav}>
      <div className={s.menu}>
        <LogoMain className={s.logo} />
        <SidebarLinks
          navState={navState}
          setNavState={setNavState}
          setIsNavModalOpen={setIsNavModalOpen}
          unreadCount={unreadCount}
          user={user}
          profileImg={profileImg}
        />
      </div>
    </div>
  );
};

