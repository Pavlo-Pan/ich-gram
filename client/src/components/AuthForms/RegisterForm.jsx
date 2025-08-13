import s from "./AuthForms.module.scss";
import LogoMain from "../../components/logos/LogoMain";
import { Link } from "react-router-dom";
import { useRegister } from "../../customHooks/useRegister";
import { Toaster } from "react-hot-toast";

export const RegisterForm = () => {
  const { register, handleSubmit, errors, onSubmit, isLoading, error } =
    useRegister();

  return (
    <div className={s.authForm}>
      <div className={s.formContainerAuth}>
        <LogoMain className={s.logoR} />
        <p className={s.description}>
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className={s.formAuth}>
          <div className={s.inputContainer}>
            <input
              className={s.inputAuth}
              name="email"
              placeholder="Email"
              type="text"
              {...register("email", {
                required: "Email is required",
                maxLength: 20,
              })}
            />
            {errors.email && (
              <p className={s.validError}>{errors.email.message}</p>
            )}
          </div>
          <div className={s.inputContainer}>
            <input
              className={s.inputAuth}
              placeholder="Full Name"
              type="text"
              name="fullName"
              {...register("fullName", {
                required: "Full name is required",
                maxLength: 20,
              })}
            />
            {errors.fullName && (
              <p className={s.validError}>{errors.fullName.message}</p>
            )}
          </div>
          <div className={s.inputContainer}>
            <input
              className={s.inputAuth}
              placeholder="Username"
              type="text"
              {...register("username", {
                required: "Username is required",

                maxLength: 20,
              })}
            />

            {errors.username && (
              <p className={s.validError}>{errors.username.message}</p>
            )}
          </div>
          <div className={s.inputContainer}>
            <input
              className={s.inputAuth}
              placeholder="Password"
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: 6,
              })}
            />

            {errors.password && (
              <p className={s.validError}>{errors.password.message}</p>
            )}
          </div>
          <div className={s.terms}>
            <p>
              People who use our service may have uploaded your contact
              information to Instagram.{" "}
              <Link className={s.termsLink} to="/learn-more">
                Learn More
              </Link>{" "}
            </p>

            <p>
              By signing up, you agree to our{" "}
              <Link className={s.termsLink} to="/terms">
                Terms,{" "}
              </Link>
              <Link className={s.termsLink} to="/privacy">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link className={s.termsLink} to="/cookies">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
          <button disabled={isLoading} type="submit" className={s.registerBtn}>
            Sign up
          </button>
          {error && (
  <p className={s.globalError}>
    {error.data?.message || "Registration failed"}
  </p>
)}

        </form>
      </div>
      <div className={s.loginRef}>
        <p className={s.loginText}>
          <span>Have an account?</span>
          <Link className={s.loginLink} to="/login">
            Log in
          </Link>
        </p>
      </div>
      <Toaster />
    </div>
  );
};
