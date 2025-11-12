import { CiCircleCheck } from "react-icons/ci";
import { FiDownload } from "react-icons/fi";
import { IoArrowBackSharp } from "react-icons/io5";
import { useStateContext } from "../context/StateContext";
const SuccessPage = () => {
  const {paymentDetails, checkoutPrice} = useStateContext();

  return (
    paymentDetails && (
      <div className="fixed z-40 inset-0 bg-black/50 overflow-y-scroll p-8">
        <div className="bg-white w-[450px] p-8 rounded-lg shadow-lg shadow-slate-500 text-center space-y-4 mx-auto">
          <div className="flex justify-center">
            <CiCircleCheck className="text-red-600 bg-red-200 text-2xl w-10 h-10 p-2 rounded-full font-bold" />
          </div>
          <h2 className="text-xl font-semibold text-red-600">
            Payment Successful
          </h2>
          <p>
            Your payment has been processed successfully. You will receive a
            confirmation email shortly
          </p>
          <div className="space-y-4 bg-slate-100 p-4 rounded-md text-sm">
            <div className="flex justify-between items-center">
              <span>Amount</span>
              <span>{"#" + checkoutPrice.toString()
                    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span>
            </div>
            <hr />
            <div className="flex justify-between items-center">
              <span>Transaction status</span>
              <span className="bg-red-200 p-1 rounded-md">
                {paymentDetails.status}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Transaction ID</span>
              <span className="bg-red-200 p-1 rounded-md">
                {paymentDetails.id}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Date</span>
              <span>{paymentDetails.date.toLocaleString("en-GB",{
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Merchant</span>
              <span>Gadget Nest</span>
            </div>
          </div>
          <div className="bg-red-200 p-2 rounded-md text-sm">
            Receipt sent to customer@gmail.com
          </div>
          <div className="pt-5 space-y-4">
            <button className="text-sm flex gap-4 items-center justify-center bg-black text-white rounded-md p-2 w-full ">
              <FiDownload />
              <span>Download Receipt</span>
            </button>
            <button className="bg-white text-sm flex justify-center items-center gap-4 border  border-slate-200 text-black rounded-md p-2 w-full">
              <IoArrowBackSharp />
              <span>Return to store</span>
            </button>
          </div>
          <p className="text-xs text-slate-600">
            Need help? Contact our support team at gadgetnest@gmail.com
          </p>
        </div>
      </div>
    )
  );
};

export default SuccessPage;
