"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

export interface IQuery {
  name: string;
  value: string;
}

export const useUpdateQuery = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const createQueryString = useCallback(
    (dataArr: IQuery[] = [], isSingleItem: boolean = false) => {
      const params = new URLSearchParams(searchParams.toString());

      if (isSingleItem && dataArr.length > 0) {
        const { name, value } = dataArr[0];
        params.set(name, value);
      } else {
        dataArr.forEach(({ name, value }) => {
          params.set(name, value);
        });
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  return createQueryString;
};
