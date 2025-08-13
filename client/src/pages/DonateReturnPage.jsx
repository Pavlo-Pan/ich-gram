import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { baseUrl } from "../services/config";

export const DonateReturnPage = () => {
  const [status, setStatus] = useState(null);
  const [customerEmail, setCustomerEmail] = useState("");

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get("session_id");

    fetch(`${baseUrl}/stripe/session-status?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        setStatus(data.status);
        setCustomerEmail(data.customer_email);
      });
  }, []);

  if (status === "open") {
    return <Navigate to="/donate" />;
  }

  if (status === "complete") {
    return (
      <section id="success">
        <p>
          We appreciate your donation! A confirmation email will be sent to {customerEmail}.
        </p>
      </section>
    );
  }

  return null;
};
