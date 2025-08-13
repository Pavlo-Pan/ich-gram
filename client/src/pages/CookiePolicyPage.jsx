import s from "./Pages.module.scss";

export const CookiePolicyPage = () => {
  return (
    <section className={s.legalPage}>
      <h1>Cookie Policy</h1>
      <p>
        This Cookie Policy explains how Ichgram uses cookies in accordance with
        the German Telecommunications-Telemedia Data Protection Act (TTDSG).
      </p>
      <h2>What Are Cookies?</h2>
      <p>
        Cookies are small files stored on your device. We use essential cookies
        to operate the service and, with your consent, analytics cookies to
        understand how Ichgram is used.
      </p>
      <h2>Your Choices</h2>
      <p>
        You can manage or withdraw your consent at any time through your browser
        settings or the cookie banner. For more details, see our Privacy Policy.
      </p>
    </section>
  );
};
