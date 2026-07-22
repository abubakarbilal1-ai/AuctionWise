import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL;

const commissionSlice = createSlice({
  name: "commission",
  initialState: { loading: false },
  reducers: {
    postCommissionProofRequest(state) { state.loading = true; },
    postCommissionProofSuccess(state) { state.loading = false; },
    postCommissionProofFailed(state) { state.loading = false; },
  },
});

export const postCommissionProof = (data) => async (dispatch) => {
  dispatch(commissionSlice.actions.postCommissionProofRequest());
  try {
    const response = await axios.post(`${API}/api/v1/commission/proof`, data, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch(commissionSlice.actions.postCommissionProofSuccess());
    toast.success(response.data.message);
  } catch (error) {
    dispatch(commissionSlice.actions.postCommissionProofFailed());
    toast.error(error.response?.data?.message || "Failed to submit commission proof.");
  }
};

export default commissionSlice.reducer;
