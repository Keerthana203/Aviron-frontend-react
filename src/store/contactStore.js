import { create } from "zustand";
import { submitContactForm } from "../api/contactService";

export const useContactStore = create((set) => ({
  loading: false,
  success: false,
  error: null,

  submitContact: async (data) => {
    set({ loading: true, success: false, error: null });

    try {
      await submitContactForm(data);
      set({ success: true });
    } catch (error) {
      set({ error: error });
    } finally {
      set({ loading: false });
    }
  }
}));
