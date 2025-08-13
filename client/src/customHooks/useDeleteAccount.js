import { useState } from "react";
import toast from "react-hot-toast";
import {
  useRequestDeleteAccountMutation,
  useCancelDeleteAccountMutation,
} from "../services/userApi";

export const useDeleteAccount = () => {
  const [deleteAccount, { isLoading: isDeleting }] =
    useRequestDeleteAccountMutation();
  const [cancelDelete, { isLoading: isCanceling }] =
    useCancelDeleteAccountMutation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [password, setPassword] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await deleteAccount({ password }).unwrap();
      toast.success("Account scheduled for deletion");
      setShowDeleteModal(false);
    } catch (error) {
      toast.error("Error scheduling account deletion");
      console.error("Error scheduling account deletion", error);
    }
  };

  const handleGoogleDelete = async (credentialResponse) => {
    try {
      await deleteAccount({ credential: credentialResponse.credential }).unwrap();
      toast.success("Account scheduled for deletion");
      setShowDeleteModal(false);
    } catch (error) {
      toast.error("Error scheduling account deletion");
      console.error("Error scheduling account deletion", error);
    }
  };

  const handleCancelDeletion = async () => {
    try {
      await cancelDelete().unwrap();
      toast.success("Account deletion cancelled");
    } catch (error) {
      toast.error("Error cancelling account deletion");
      console.error("Error cancelling account deletion", error);
    }
  };

  return {
    showDeleteModal,
    setShowDeleteModal,
    password,
    setPassword,
    handleDelete,
    handleGoogleDelete,
    handleCancelDeletion,
    isDeleting,
    isCanceling,
  };
};
