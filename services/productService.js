import axios from "axios";

const API =
  "http://localhost:5000/api/products";

export const createProduct =
  async (productData, token) => {

    return axios.post(
      API,

      productData,

      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );
  };

export const getProducts =
  async () => {

    return axios.get(API);
  };

export const getMyProducts =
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

export const deleteProduct =
  async (id, token) => {

    return axios.delete(
      `${API}/${id}`,

      {
        headers: {
          Authorization:
            `Bearer ${token}`,
        },
      }
    );
  };