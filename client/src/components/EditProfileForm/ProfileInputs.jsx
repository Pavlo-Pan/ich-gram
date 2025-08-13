import PropTypes from "prop-types";
import WebsiteIcon from "../../components/icons/WebsiteIcon";
import s from "./EditProfileForm.module.scss";

export const ProfileInputs = ({ register, errors, handleFieldUpdate, watch }) => (
  <>
    <label className={s.label} htmlFor="">
      Username
      <input
        {...register("username", {
          required: "Username is required",
          maxLength: 120,
          onBlur: (e) => handleFieldUpdate("newUsername", e.target.value),
        })}
        className={s.usernameInput}
        type="text"
      />
    </label>
    {errors.username && <p className={s.error}>{errors.username.message}</p>}
    <label className={s.label} htmlFor="">
      Website
      <input
        {...register("website", {
          maxLength: 120,
          onBlur: (e) => handleFieldUpdate("website", e.target.value),
        })}
        className={s.websiteInput}
        type="text"
      />
      <WebsiteIcon className={s.websiteIcon} />
    </label>
    {errors.website && <p className={s.error}>{errors.website.message}</p>}
    <label className={s.label} htmlFor="">
      About
      <textarea
        {...register("about", {
          maxLength: 150,
          onBlur: (e) => handleFieldUpdate("about", e.target.value),
        })}
        className={s.abouInput}
        type="text"
        name="about"
        id="aboutInput"
        maxLength="150"
      ></textarea>
      <div className={s.symbols}>{watch("about").length}/150</div>
    </label>
    {errors.about && <p className={s.error}>{errors.about.message}</p>}
  </>
);

ProfileInputs.propTypes = {
  register: PropTypes.func,
  errors: PropTypes.object,
  handleFieldUpdate: PropTypes.func,
  watch: PropTypes.func,
};
