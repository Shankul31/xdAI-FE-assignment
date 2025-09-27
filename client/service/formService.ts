import axiosInstance from "../utils/axiosInstance";

export const submitForm = async (data: any) => {
  try {
    const response = await axiosInstance.post("/api/submit", data);
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Failed to submit form"
    );
  }
};
