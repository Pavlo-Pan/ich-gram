import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  useResetPasswordMutation,
  useResetPasswordStep2Mutation,
} from "../services/api";
import toast from "react-hot-toast";

export const useResetPassword = () => {
  const navigate = useNavigate();
  const { username } = useParams();
  const [resetPassword] = useResetPasswordMutation();
  const [resetPasswordStep2] = useResetPasswordStep2Mutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmitStep1 = async (data) => {
    try {
      const emailOrUsername = {
        emailOrUsername: data.emailOrUsername,
      };
      const response = await resetPassword(emailOrUsername).unwrap();
      toast.success("Reset code sent to email");
      const username = response.username;
      reset();
      const resetUrl = `/reset-password/${username}`;
      navigate(resetUrl);
    } catch (error) {
      toast.error("Error resetting password");
      console.error("Error resetting password step 1:", error);
    }
  };

  const onSubmitStep2 = async (data) => {
    try {
      const resetData = {
        password: data.password,
        code: data.code,
        username: username,
      };
      await resetPasswordStep2(resetData).unwrap();
      await toast.success("Your password has been changed successfully!");
      reset();
      navigate("/login");
    } catch (error) {
      toast.error("Error resetting password");
      console.error("Error resetting password step 2:", error);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmitStep1,
    onSubmitStep2,
  };
};

