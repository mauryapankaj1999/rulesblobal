export const useRandomLightColor  = () => {
    const r = Math.floor(200 + Math.random() * 55); // 200–255
    const g = Math.floor(200 + Math.random() * 55);
    const b = Math.floor(200 + Math.random() * 55);
    return `#${r.toString(16)}${g.toString(16)}${b.toString(16)}`;
  };
  