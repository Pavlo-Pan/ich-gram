import s from "./EditProfileForm.module.scss";
import PropTypes from "prop-types";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import { Toaster } from "react-hot-toast";

export const CropperModal = ({
  preview,
  setShowCropper,
  user,
  cropperRef,
  cropImage,
  setPreview,
}) => (
  <div
    className={s.cropperModal}
    onClick={() => {
      setShowCropper(false);
      setPreview(user?.profile_image);
    }}
  >
    <div
      className={s.cropperContainer}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <Cropper
        src={preview}
        style={{
          height: 500,
          width: "100%",
        }}
        aspectRatio={1}
        guides={false}
        ref={cropperRef}
        viewMode={1}
        minCropBoxHeight={50}
        minCropBoxWidth={50}
        background={false}
      />
      <button className={s.cropBtn} type="button" onClick={cropImage}>
        Save & Continue
      </button>
    </div>
    <Toaster position="top-center" reverseOrder={true} />
  </div>
);

CropperModal.propTypes = {
  preview: PropTypes.string,
  setShowCropper: PropTypes.func.isRequired,
  user: PropTypes.object,
  cropperRef: PropTypes.object.isRequired,
  cropImage: PropTypes.func.isRequired,
  setPreview: PropTypes.func.isRequired,
};
