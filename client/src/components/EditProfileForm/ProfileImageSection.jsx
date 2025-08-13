import Avatar from "react-avatar";
import PropTypes from "prop-types";
import s from "./EditProfileForm.module.scss";

export const ProfileImageSection = ({ avatarSrc, register, handleFileChange, user }) => (
  <div className={s.changeImg}>
    <div className={s.preview}>
      <Avatar src={avatarSrc} key={avatarSrc} size="56" round={true} />
      <div className={s.info}>
        <h2>{user?.username}</h2>
        <p>{user?.bio}</p>
      </div>
    </div>
    <input
      {...register("profileImage")}
      type="file"
      style={{ display: "none" }}
      id="file-upload"
      onChange={(e) => handleFileChange(e)}
    />
    <label
      style={{ width: 114 }}
      className={s.uploadImgBtn}
      htmlFor="file-upload"
    >
      New photo
    </label>
  </div>
);

ProfileImageSection.propTypes = {
  avatarSrc: PropTypes.any,
  register: PropTypes.func,
  handleFileChange: PropTypes.func,
  user: PropTypes.object,
};
