import PropTypes from "prop-types";
import s from "./EditProfileForm.module.scss";

export const DeleteAccountButton = ({
  user,
  timeLeft,
  handleCancelDeletion,
  isCanceling,
  setShowDeleteModal,
}) =>
  user?.deleteAt ? (
    <button
      type="button"
      className={s.deleteBtn}
      onClick={handleCancelDeletion}
      disabled={isCanceling}
    >
      {timeLeft
        ? `Cancel account deletion (${timeLeft})`
        : "Cancel account deletion"}
    </button>
  ) : (
    <button
      type="button"
      className={s.deleteBtn}
      onClick={() => setShowDeleteModal(true)}
    >
      Delete account
    </button>
  );

DeleteAccountButton.propTypes = {
  user: PropTypes.object,
  timeLeft: PropTypes.string,
  handleCancelDeletion: PropTypes.func,
  isCanceling: PropTypes.bool,
  setShowDeleteModal: PropTypes.func,
};
