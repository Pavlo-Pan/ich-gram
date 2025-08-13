import { useState, useCallback } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export const DonatePage = () => {
  const [amount, setAmount] = useState(""); // сумма пожертвования
  const [clientSecret, setClientSecret] = useState(null);

  const createCheckoutSession = useCallback(() => {
    fetch("/api/stripe/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: parseFloat(amount) }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка при создании сессии");
        return res.json();
      })
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((err) => {
        console.error("Ошибка:", err.message);
      });
  }, [amount]);

  return (
    <div>
      {!clientSecret ? (
        <div style={{ maxWidth: 400, margin: "0 auto", padding: "2rem" }}>
          <h2>Сделать пожертвование</h2>
          <label>
            Сумма (€):
            <input
              type="number"
              step="0.01"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Введите сумму"
              required
            />
          </label>
          <br />
          <button onClick={createCheckoutSession} disabled={!amount}>
            Перейти к оплате
          </button>
        </div>
      ) : (
        <div id="checkout">
          <EmbeddedCheckoutProvider
            stripe={stripePromise}
            options={{ clientSecret }}
          >
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>
      )}
    </div>
  );
};
