import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  useGetMeQuery,
  useEditProfileMutation,
  userApi,
} from "../../services/userApi";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useProfileImage } from "./useProfileImage";

export const useEditProfile = () => {
  const {
    cropData,
    cropperRef,
    showCropper,
    preview,
    handleFileChange,
    cropImage,
    setShowCropper,
    setPreview,
  } = useProfileImage();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { data: fetchedUser, isLoading, isFetching } = useGetMeQuery();
  const [user, setUser] = useState(null);
  const [
    editProfile,
    { isLoading: isLoadingUpdating, error: errorUpdating, isSuccess },
  ] = useEditProfileMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: user?.username || "",
      website: user?.bio_website || "",
      about: user?.bio || "",
      profileImage: null,
    },
  });

  useEffect(() => {
    if (fetchedUser) {
      setUser(fetchedUser);
      if (fetchedUser.profile_image) {
        const version = localStorage.getItem("avatarVersion");
        const profileImg = `${fetchedUser.profile_image}${
          version ? `?v=${version}` : ""
        }`;
        setPreview(profileImg);
      }
      setValue("username", fetchedUser.username);
      setValue("website", fetchedUser.bio_website);
      setValue("about", fetchedUser.bio);
    }
  }, [fetchedUser, setValue, setPreview]);

  const handleFieldUpdate = async (fieldName, value) => {
    try {
      const formData = new FormData();
      formData.append(fieldName === "about" ? "bio" : fieldName, value);

      const res = await editProfile({
        username: user.username,
        credentials: formData,
      }).unwrap();

      dispatch(
        userApi.util.updateQueryData("getMe", undefined, (draft) => {
          Object.assign(draft, res);
        })
      );
      setUser(res);
      toast.success(`${fieldName} updated`);
    } catch (error) {
      toast.error(`Error updating ${fieldName}`);
      console.error("Field update failed:", error);
    }
  };

  const onSubmit = async (data) => {
    let toastId;
    try {
      toastId = toast.loading("Updating profile...");
      const formData = new FormData();
      if (cropData) {
        const blob = await (await fetch(cropData)).blob();
        formData.append("image", blob, "profile.jpg");
      } else if (data.profileImage && data.profileImage[0]) {
        formData.append("image", data.profileImage[0]);
      }

      formData.append("newUsername", data.username);
      formData.append("website", data.website);
      formData.append("bio", data.about);

      const res = await editProfile({
        username: user.username,
        credentials: formData,
      }).unwrap();
      localStorage.setItem("avatarVersion", Date.now().toString());
      dispatch(
        userApi.util.updateQueryData("getMe", undefined, (draft) => {
          Object.assign(draft, res);
        })
      );
      setUser(res);
      toast.success("Edited profile successfully", { id: toastId });
      navigate(-1);
    } catch (error) {
      toast.error("Something went wrong while updating profile", {
        id: toastId,
      });
      console.error("Failed to edit profile: ", error);
    }
  };

  return {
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
  };
};
