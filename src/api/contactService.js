//service layer

import api from "./axiosConfig";
import { CONTACT_API } from "../constants/apiEndpoints";

export const submitContactForm = async (formData) => {
  const payload = {
    ...formData,
    phone: "+91" + formData.phone
  };
  
  return api.post(CONTACT_API.SUBMIT, payload);
};
