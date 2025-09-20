import { useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";
import Base_Url, { GeneralApiResponse } from "./url.service";

const prefix = "/contact";

export interface IContactEnquiry {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export const useContactApiHook = () => {
  const addEnquiry = async (obj: IContactEnquiry) => {
    return axios.post<GeneralApiResponse>(`${Base_Url}${prefix}`, obj);
  };

  return {
    addEnquiry,
  };
};

export const useAddContactEnquiry = () => {
  const apis = useContactApiHook();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apis.addEnquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact enquiry add "] });
    },
  });
};
