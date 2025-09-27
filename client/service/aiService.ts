import axiosInstance from "../utils/axiosInstance";

export const fetchSuggestion = async (
  prompt: string,
  language: string = "en"
) => {
  try {
    const response = await axiosInstance.post("/api/suggestion", {
      prompt,
      language,
    });
    return response.data.suggestion;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        "Failed to fetch suggestion"
    );
  }
};
