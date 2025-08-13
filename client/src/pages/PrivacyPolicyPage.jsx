import s from "./Pages.module.scss";

export const PrivacyPolicyPage = () => {
  return (
    <section className={s.legalPage}>
      <h1>Privacy Policy</h1>
      <p>
        Ichgram GmbH is committed to protecting your personal data in
        accordance with the EU General Data Protection Regulation (GDPR) and
        the German Federal Data Protection Act (BDSG).
      </p>
      <h2>Data Controller</h2>
      <p>Ichgram GmbH, Berlin, Germany. Contact: privacy@ichgram.example</p>
      <h2>Purpose of Processing</h2>
      <p>
        We process your data to provide and improve the Ichgram service, to
        ensure security, and to comply with legal obligations.
      </p>
      <h2>Your Rights</h2>
      <p>
        You have the right to access, rectify, erase, restrict processing, and
        port your data. You may also lodge a complaint with a supervisory
        authority in the EU.
      </p>
      <p>
        For any requests, please contact us. We will respond in accordance with
        applicable German and EU data protection laws.
      </p>
    </section>
  );
};
