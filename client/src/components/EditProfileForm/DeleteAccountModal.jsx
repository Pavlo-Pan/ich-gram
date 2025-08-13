import s from "./EditProfileForm.module.scss";
import PropTypes from "prop-types";
import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";

export const DeleteAccountModal = ({
  password,
  setPassword,
  isDeleting,
  onDelete,
  onClose,
  handleGoogleDelete,
}) => (
  <div className={s.deleteModal} onClick={onClose}>
    <div className={s.deleteModalContent} onClick={(e) => e.stopPropagation()}>
      <form className={s.deleteForm} onSubmit={onDelete}>
        <input
          type="password"
          className={s.passwordInput}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={isDeleting}
          className={s.confirmDeleteBtn}
        >
          Confirm delete
        </button>
      </form>
      <div className={s.or}>OR</div>
      <GoogleLogin
        onSuccess={handleGoogleDelete}
        onError={() => toast.error("Google auth failed")}
      />
    </div>
  </div>
);

DeleteAccountModal.propTypes = {
  password: PropTypes.string.isRequired,
  setPassword: PropTypes.func.isRequired,
  isDeleting: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  handleGoogleDelete: PropTypes.func.isRequired,
};
