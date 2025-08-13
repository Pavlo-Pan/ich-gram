import { useNavigate } from "react-router-dom";
import { useGoogleLoginMutation } from "../services/api";
import toast from "react-hot-toast";

export const useGoogleAuth = () => {
  const [googleLogin] = useGoogleLoginMutation();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      await googleLogin({ credential: credentialResponse.credential }).unwrap();
      toast.success("User logged in successfully ");
      navigate("/");
    } catch (error) {
      toast.error("Error logging in user");
      console.error("Error logging in user", error);
    }
  };

  const handleGoogleError = () => {
    toast.error("Error logging in user");
  };

  return { handleGoogleSuccess, handleGoogleError };
};

