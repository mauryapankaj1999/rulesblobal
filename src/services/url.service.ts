const Base_Url = `${process.env.NEXT_PUBLIC_API_URL}/${process.env.NEXT_PUBLIC_API_VERSION}`;

export const generateFilePath = (filename: string) => {
  return filename
    ? `${process.env.NEXT_PUBLIC_API_URL}/uploads/${filename}`
    : "";
};

export type GeneralApiResponse<T = unknown, A = unknown> = {
  message: string;
  data?: T;
  token?: string;
  refreshToken?: string;
  total?: number;
  additionalData?: A;
  success?: boolean;
};

export type GeneralApiResponsePagination<T = unknown> = {
  isLoading?: boolean | undefined;
  message: string;
  data: T[];
  total?: number;
  hasNextPage?: boolean | undefined;
};



export default Base_Url;
