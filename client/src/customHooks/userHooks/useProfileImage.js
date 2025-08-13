import { useState, useRef } from "react";

export const useProfileImage = () => {
  const [cropData, setCropData] = useState(null);
  const cropperRef = useRef(null);
  const [showCropper, setShowCropper] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be smaller than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setPreview(reader.result);
        setShowCropper(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const cropImage = () => {
    if (cropperRef.current) {
      const croppedCanvas = cropperRef.current.cropper.getCroppedCanvas();
      if (croppedCanvas) {
        const base64 = croppedCanvas.toDataURL("image/jpeg");
        setCropData(base64);
        setPreview(base64);
        setShowCropper(false);
      }
    }
  };

  return {
    cropData,
    cropperRef,
    showCropper,
    preview,
    handleFileChange,
    cropImage,
    setShowCropper,
    setPreview,
  };
};
