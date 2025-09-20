export const formatDate = (isoDate: string | Date): string => {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const getDayName = (isoDate: string): string => {
  return new Date(isoDate).toLocaleDateString("en-GB", { weekday: "long" });
};
