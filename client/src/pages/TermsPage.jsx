import s from "./Pages.module.scss";

export const TermsPage = () => {
  return (
    <section className={s.legalPage}>
      <h1>Terms of Service</h1>
      <p>
        These Terms of Service govern the use of Ichgram. By creating an
        account or using our services you agree to be bound by these terms.
      </p>
      <h2>1. Scope</h2>
      <p>
        Ichgram GmbH, based in Berlin, Germany, operates the platform. The
        service is intended for private, non-commercial use.
      </p>
      <h2>2. User Obligations</h2>
      <p>
        You agree to provide accurate information and to use the platform in
        accordance with German law. You are responsible for the content you
        share and must respect the rights of others.
      </p>
      <h2>3. Liability</h2>
      <p>
        We strive to keep Ichgram available, but do not guarantee continuous
        operation. We are liable only for intent and gross negligence as
        permitted by German law.
      </p>
      <h2>4. Governing Law</h2>
      <p>
        These terms are governed by the laws of Germany. The courts of Berlin
        have exclusive jurisdiction over any disputes arising from the use of
        Ichgram.
      </p>
    </section>
  );
};
