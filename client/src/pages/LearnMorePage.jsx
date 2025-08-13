import s from "./Pages.module.scss";

export const LearnMorePage = () => {
  return (
    <section className={s.legalPage}>
      <h1>Contact Information Uploads</h1>
      <p>
        Other people may have uploaded your contact details to Ichgram to
        connect with friends. Under the General Data Protection Regulation
        (GDPR) you have the right to object to this processing at any time.
      </p>
      <p>
        If you would like your information removed or want to learn more
        about how we handle contact data, please contact us at
        privacy@ichgram.example. We will review your request in accordance
        with German data protection law.
      </p>
    </section>
  );
};
