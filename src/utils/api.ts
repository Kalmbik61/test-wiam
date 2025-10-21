const API_BASE_URL = "https://dummyjson.com";

export const fetchCategories = async (): Promise<string[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/category-list`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const categories: string[] = await response.json();
    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
};

export interface SubmitApplicationData {
  firstName: string;
  lastName: string;
}

export interface SubmitApplicationResponse {
  id: number;
  title: string;
  [key: string]: any;
}

export const submitApplication = async (
  data: SubmitApplicationData
): Promise<SubmitApplicationResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: `${data.firstName} ${data.lastName}`,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: SubmitApplicationResponse = await response.json();
    return result;
  } catch (error) {
    console.error("Error submitting application:", error);
    throw error;
  }
};
