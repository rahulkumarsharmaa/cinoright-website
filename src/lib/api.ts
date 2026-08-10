import axios from "axios";

// Base URL for API requests
export const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ConfigData {
  title?: string;
  logoUrl?: string;
  faviconUrl?: string;
  email?: string;
  phone?: string;
  address?: string;
  [key: string]: any;
}

export interface EnquiryData {
  type?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface PolicyData {
  title: string;
  content: string;
  [key: string]: any;
}

/**
 * Fetch website dynamic configurations (title, logo, favicon, email, phone, address).
 * @returns {Promise<ConfigData | null>} The configuration object.
 */
export const getConfig = async (): Promise<ConfigData | null> => {
  try {
    const response = await apiClient.get("/user/config/list");
    const data = response.data;

    // Normalize data: backend could return array or nested structure
    if (Array.isArray(data)) {
      return data[0] || null;
    }
    if (data && Array.isArray(data.data)) {
      return data.data[0] || null;
    }
    if (data && data.data) {
      return data.data;
    }
    return data;
  } catch (error) {
    console.error("Error fetching website config:", error);
    throw error;
  }
};

/**
 * Submit contact or lead enquiry to the backend.
 * @param {EnquiryData} enquiryData - The enquiry form details (e.g., name, email, subject, message).
 * @returns {Promise<any>} API response data.
 */
export const createEnquiry = async (enquiryData: EnquiryData): Promise<any> => {
  try {
    const response = await apiClient.post("/user/enquiry/create-enquiry", enquiryData);
    return response.data;
  } catch (error) {
    console.error("Error submitting enquiry:", error);
    throw error;
  }
};

/**
 * Fetch a website policy by type (terms, privacy, refund).
 * @param {string} type - The policy type ('terms', 'privacy', 'refund')
 * @returns {Promise<PolicyData>} The policy object containing title and content.
 */
export const getPolicy = async (type: string): Promise<PolicyData> => {
  try {
    const response = await apiClient.get("/user/policy/policy-by-type/", {
      params: { type }
    });
    const data = response.data;
    
    // Normalize response in case it's wrapped in a data property
    if (data && data.data) {
      return data.data;
    }
    return data;
  } catch (error) {
    console.error(`Error fetching ${type} policy:`, error);
    throw error;
  }
};

/**
 * Utility function to convert relative media paths to absolute URLs using API base.
 * @param {string} [path] - The media path (e.g. /uploads/settings/...)
 * @returns {string} Fully qualified media URL.
 */
export const getMediaUrl = (path?: string): string => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
};

export default apiClient;
