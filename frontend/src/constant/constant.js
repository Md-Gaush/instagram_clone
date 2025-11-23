import { resolvePath } from "react-router-dom";

export const USER_API_ENDPOINT = "http://localhost:7000";

export const readFileDataUrl = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
  
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
  
      reader.readAsDataURL(file);
    });
  };