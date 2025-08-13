import { Router } from "express";
import Stripe from "stripe";

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount } = req.body as { amount: number };
    const domain = process.env.CLIENT_URL || "http://localhost:5173";

    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: "Donation",
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      return_url: `${domain}/donate/return?session_id={CHECKOUT_SESSION_ID}`,
    });

    res.send({ clientSecret: session.client_secret });
  } catch (error) {
    console.error("Error creating checkout session", error);
    res.status(500).send({ error: "Unable to create session" });
  }
});

router.get("/session-status", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(
      req.query.session_id as string
    );

    res.send({
      status: session.status,
      customer_email: session.customer_details?.email,
    });
  } catch (error) {
    console.error("Error retrieving session", error);
    res.status(500).send({ error: "Unable to retrieve session" });
  }
});

export default router;
