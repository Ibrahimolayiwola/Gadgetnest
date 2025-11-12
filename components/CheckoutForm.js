"use client";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useContext, useEffect, useState } from "react";
import { useStateContext } from "../context/StateContext";
import { urlFor } from "../lib/client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useRouter } from "next/router";
const CheckoutForm = ({ onReady }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { cartItems, totalPrice, totalQuantities, checkoutPrice, setPaymentDetails, shippingFee, singleCheckout, buyItem } =
    useStateContext();
  const router = useRouter()
  const checkoutItem = singleCheckout ? buyItem : cartItems;
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // return_url: "http://localhost:3000/success",
      },
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message);
    } else {
      setPaymentDetails({
        id: paymentIntent.id,
        status: paymentIntent.status,
        date: new Date(paymentIntent.created * 1000)
      })

      router.push("/success")

    }

    setLoading(false);
  };

  useEffect(() => {
    if (!elements) return;

    const paymentElement = elements.getElement("payment");
    if (paymentElement) {
      paymentElement.on("ready", () => {
        if (onReady) onReady();
      });
    }

  }, [elements, onReady]);

  return (
    <div className="mt-12 flex max-md:flex-col justify-center items-center  gap-10">
      <form onSubmit={handleSubmit} className="w-2/3">
        <PaymentElement />
        <button
          disabled={loading || !stripe || !elements}
          className="bg-red-500 text-white px-4 py-2 mt-4 rounded-md"
        >
          {loading ? "Processing" : "Pay now"}
        </button>
        {message && <div className="mt-2 text-red-400">{message}</div>}
      </form>
      <div className="bg-gray-100 w-[350px] rounded-2xl text-black p-8 space-y-8">
        <Swiper
          centeredSlides={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
        >
          {checkoutItem &&
            checkoutItem.map(({ name, image, _id, price }) => {
              return (
                <SwiperSlide key={_id}>
                  <div className="bg-white p-2 flex gap-10 items-center rounded-lg">
                    <div className="p-2 bg-gray-100 rounded-md">
                      <Image
                        src={urlFor(image[0])}
                        alt={name}
                        width={60}
                        height={60}
                      />
                    </div>
                    <div className="text-sm space-y-6 text-slate-600 font-semibold">
                      <p>{name}</p>
                      <p className="font-semibold text-red-600">#{price.toString()
                        .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
        </Swiper>
        <div className="bg-white rounded-lg p-4 space-y-4 text-sm text-slate-600">
          <h3>Payment Details</h3>
          <hr />
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p>Order Summary</p>
              <p>{singleCheckout ? '1 item' : totalQuantities + 'items'} </p>
            </div>
            <div className="flex justify-between items-center">
              <p>Sub Total</p>
              <p>#{singleCheckout ? buyItem[0].price.toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",") :  totalPrice.toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
            </div>
            <div className="flex justify-between items-center">
              <p>Shipping Fee</p>
              <p>{singleCheckout ? '#250' : "#" + shippingFee.toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
            </div>
            <hr />
            <div className="flex justify-between items-center">
              <p className="font-semibold">Total Amount</p>
              <p className="text-red-600 font-semibold">{"#" + checkoutPrice.toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;
