import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../services/api";
import toast from "react-hot-toast";

export const useLogin = () => {
  const [login, { isLoading, error }] = useLoginMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const user = {
        login: data.login,
        password: data.password,
      };

      await login(user).unwrap();
      toast.success("User logged in successfuly ");

      navigate("/");
    } catch (error) {
      toast.error("Error logging in user");
      console.error("Error logging in user", error);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isLoading,
    error,
  };
};

