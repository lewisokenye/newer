import axios from "axios";

export async function initiatePayment(amount, email) {
  const res = await axios.post("/api/paystack/initiate", { amount, email });
  return res.data;
}
