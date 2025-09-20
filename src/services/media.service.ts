import { useQuery } from "@tanstack/react-query";

import axios from "axios";
import Base_Url, { GeneralApiResponse } from "./url.service";

const prefix = "/media";

export interface IPagination {
  pageSize: number;
  pageIndex: number;
}

export interface IMedia {
  _id?: string;
  link?: string;
  img?: string;
    imgLink?: string;
  source?: string;
  headline?: string;
  status?: boolean;
  onHome?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export const useMediaApiHook = () => {
  const getMedia = async (obj: IPagination) => {
    return axios.get<GeneralApiResponse<IMedia[]>>(`${Base_Url}${prefix}/`, {
      params: {
        pageSize: obj.pageSize,
        pageIndex: obj.pageIndex,
      },
    });
  };

  const getAllData = async () => {
    return axios.get<GeneralApiResponse<IMedia[]>>(`${Base_Url}${prefix}/getAllDataWithoutPagination/`);
  };

  return {
    getMedia,
    getAllData,
  };
};

export const useMedia = (obj: IPagination = {} as IPagination) => {
  const apis = useMediaApiHook();

  return useQuery({
    queryKey: ["Media  get all with pagination", obj?.pageSize, obj?.pageIndex],
    queryFn: () => apis.getMedia(obj).then((res) => res.data),
  });
};

export const useMediaAll = () => {
  const apis = useMediaApiHook();

  return useQuery({
    queryKey: ["Media  get all"],
    queryFn: () => apis.getAllData().then((res) => res.data),
  });
};
