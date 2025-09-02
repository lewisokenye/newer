import axios from "axios";

export async function makeDonation(data) {
  const res = await axios.post("/api/donations", data);
  return res.data;
}
