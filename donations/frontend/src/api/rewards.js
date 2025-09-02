import axios from "axios";

export async function getRewards(userId) {
  const res = await axios.get(`/api/rewards/${userId}`);
  return res.data;
}
