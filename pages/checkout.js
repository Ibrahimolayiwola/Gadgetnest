import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "../lib/stripe";
import CheckoutForm from "../components/CheckoutForm";
import { useStateContext } from "../context/StateContext";
import Loading from "../components/Loading";

const CheckoutPage = () => {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const { checkoutPrice } = useStateContext();

  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const res = await fetch(
          "http://localhost:4242/create-checkout-session",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ checkoutPrice }),
          }
        );
        const data = await res.json();
        if (data.error) {
          console.error("API Error:", data.error);
        } else {
          setClientSecret(data.clientSecret);
        }
      } catch (error) {
        console.error("Network or unexpected error:", error);
      } 
    };

    createPaymentIntent();
  }, [checkoutPrice]);
 
  const options = { clientSecret };

  return (
    <>
    {loading && <Loading/>}
      <div className="p-10">
      {clientSecret && (
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm onReady={() => setLoading(false)} />
        </Elements>
      )}
    </div>
    </>
    
  );
};

export default CheckoutPage;
