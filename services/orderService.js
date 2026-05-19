import axios from "axios";

const API =
  "http://localhost:5000/api/orders";


export const placeOrder =
  async (
    orderData,
    token
  ) => {

    return axios.post(
      API,

      orderData,

      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );
  };


export const getMyOrders =
  async (token) => {

    return axios.get(
      `${API}/my`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );
  };