import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";
import { getAuctionDetail } from "./auctionSlice";

const API = import.meta.env.VITE_API_URL;

const bidSlice = createSlice({
  name: "bid",
  initialState: {
    loading: false,
    myBids: [],
    myBidsLoading: false,
  },
  reducers: {
    bidRequest(state) { state.loading = true; },
    bidSuccess(state) { state.loading = false; },
    bidFailed(state) { state.loading = false; },
    fetchMyBidsRequest(state) { state.myBidsLoading = true; },
    fetchMyBidsSuccess(state, action) { state.myBidsLoading = false; state.myBids = action.payload; },
    fetchMyBidsFailed(state) { state.myBidsLoading = false; state.myBids = []; },
  },
});

export const placeBid = (id, data) => async (dispatch) => {
  dispatch(bidSlice.actions.bidRequest());
  try {
    const response = await axios.post(`${API}/api/v1/bid/place/${id}`, data, {
      withCredentials: true,
      headers: { "Content-Type": "application/json" },
    });
    dispatch(bidSlice.actions.bidSuccess());
    toast.success(response.data.message);
    dispatch(getAuctionDetail(id));
  } catch (error) {
    dispatch(bidSlice.actions.bidFailed());
    toast.error(error.response?.data?.message || "Failed to place bid.");
  }
};

export const fetchMyBids = () => async (dispatch) => {
  dispatch(bidSlice.actions.fetchMyBidsRequest());
  try {
    const response = await axios.get(`${API}/api/v1/bid/mybids`, { withCredentials: true });
    dispatch(bidSlice.actions.fetchMyBidsSuccess(response.data.bids));
  } catch (error) {
    dispatch(bidSlice.actions.fetchMyBidsFailed());
    console.error(error.response?.data?.message || "Failed to fetch bid history.");
  }
};

export default bidSlice.reducer;
