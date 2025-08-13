import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "../services/api";
import toast from "react-hot-toast";

export const useRegister = () => {
  const [registerUser, { isLoading, error }] = useRegisterUserMutation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const user = {
        username: data.username,
        email: data.email,
        fullName: data.fullName,
        password: data.password,
      };

      await registerUser(user).unwrap();
      toast.success("User registered successfuly ");
      navigate("/login");
    } catch (error) {
      toast.error("Error while register user");
      console.error("Error registering user", error);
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

