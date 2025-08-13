import s from "./Pages.module.scss";
import { Layout } from "../layouts";
import { EditProfileForm } from "../components/EditProfileForm/EditProfileForm";
import { useContext } from "react";
import { themeContext } from "../context/themeContext";

export const EditProfilePage = () => {
  const { theme, toggleTheme } = useContext(themeContext);

  return (
    <Layout>
      <main className={s.editProfilePage}>
        <div className={s.editProfileHeader}>
          <h1>Edit profile</h1>
          <button className={s.themeToggle} onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
        <EditProfileForm />
      </main>
    </Layout>
  );
};
