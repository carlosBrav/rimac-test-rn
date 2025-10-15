import axiosInstance from "../axios-config";

class ApiService {
  /* private static token: string | null = null;

  static setToken(token: string) {
    this.token = token;
  }

  static getToken() {
    return this.token;
  }
 */
  static async get<T>(url: string, params?: object) {
    const response = await axiosInstance.get<T>(url, { params });
    return response.data;
  }

  static async post<T>(url: string, data?: object) {
    const response = await axiosInstance.post<T>(url, data);
    return response.data;
  }

  static async put<T>(url: string, data?: object) {
    const response = await axiosInstance.put<T>(url, data);
    return response.data;
  }

  static async delete<T>(url: string) {
    const response = await axiosInstance.delete<T>(url);
    return response.data;
  }
}

export default ApiService;