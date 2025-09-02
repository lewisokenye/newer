import axios from "axios";

export default function PaymentButton({ amount, email }) {
  const handlePayment = async () => {
    try {
      const res = await axios.post("/api/paystack/initiate", { amount, email });
      if (res.data && res.data.authorization_url) {
        window.location.href = res.data.authorization_url; // redirect to Paystack checkout
      } else {
        alert("Error initiating payment");
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  return (
    <button
      onClick={handlePayment}
      className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700"
    >
      💳 Pay with Paystack
    </button>
  );
}
