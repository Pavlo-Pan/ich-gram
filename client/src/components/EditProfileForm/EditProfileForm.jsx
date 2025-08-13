import s from "./EditProfileForm.module.scss";
import { useEditProfile } from "../../customHooks/userHooks";
import { useDeleteAccount } from "../../customHooks/useDeleteAccount";
import { DeleteAccountModal } from "./DeleteAccountModal";
import { CropperModal } from "./CropperModal";
import { useEffect, useState } from "react";
import { ProfileImageSection } from "./ProfileImageSection";
import { ProfileInputs } from "./ProfileInputs";
import { DeleteAccountButton } from "./DeleteAccountButton";

export const EditProfileForm = () => {
  const {
    cropData,
    register,
    handleSubmit,
    watch,
    errors,
    showCropper,
    isLoading,
    isFetching,
    preview,
    isLoadingUpdating,
    errorUpdating,
    isSuccess,
    handleFileChange,
    handleFieldUpdate,
    cropImage,
    onSubmit,
    user,
    cropperRef,
    setShowCropper,
    setPreview,
  } = useEditProfile();

  const {
    showDeleteModal,
    setShowDeleteModal,
    password,
    setPassword,
    handleDelete,
    handleGoogleDelete,
    handleCancelDeletion,
    isDeleting,
    isCanceling,
  } = useDeleteAccount();

  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    let intervalId;
    if (user?.deleteAt) {
      const targetDate = new Date(user.deleteAt);
      const updateTime = () => {
        const now = new Date();
        const diff = targetDate.getTime() - now.getTime();
        if (diff <= 0) {
          setTimeLeft("00:00:00");
          clearInterval(intervalId);
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          setTimeLeft(
            `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
              2,
              "0"
            )}:${String(seconds).padStart(2, "0")}`
          );
        }
      };
      updateTime();
      intervalId = setInterval(updateTime, 1000);
    } else {
      setTimeLeft("");
    }

    return () => clearInterval(intervalId);
  }, [user?.deleteAt]);

  if (isLoading || isFetching) return <p className="loaderS"></p>;

  const avatarVersion = localStorage.getItem("avatarVersion");
  const userProfileImg = user?.profile_image
    ? `${user.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
    : undefined;
  const avatarSrc = cropData || preview || userProfileImg;

  return (
    <>
      <form className={s.editForm} onSubmit={handleSubmit(onSubmit)} action="">
        <ProfileImageSection
          avatarSrc={avatarSrc}
          register={register}
          handleFileChange={handleFileChange}
          user={user}
        />
        <ProfileInputs
          register={register}
          errors={errors}
          handleFieldUpdate={handleFieldUpdate}
          watch={watch}
        />
        <button
          disabled={isLoadingUpdating || isSuccess}
          type="submit"
          className={s.saveBtn}
        >
          {isSuccess ? "Saved" : "Save"}
        </button>
        {errorUpdating && (
          <div
            style={{ marginTop: 20, backgroundColor: "var(--main)" }}
            className={s.globalError}
          >
            Something went wrong while updating profile
          </div>
        )}
        <DeleteAccountButton
          user={user}
          timeLeft={timeLeft}
          handleCancelDeletion={handleCancelDeletion}
          isCanceling={isCanceling}
          setShowDeleteModal={setShowDeleteModal}
        />
      </form>
      {showDeleteModal && (
        <DeleteAccountModal
          password={password}
          setPassword={setPassword}
          isDeleting={isDeleting}
          onDelete={handleDelete}
          onClose={() => setShowDeleteModal(false)}
          handleGoogleDelete={handleGoogleDelete}
        />
      )}

      {showCropper && preview && (
        <CropperModal
          preview={preview}
          setShowCropper={setShowCropper}
          user={user}
          cropperRef={cropperRef}
          cropImage={cropImage}
          setPreview={setPreview}
        />
      )}
    </>
  );
};
