import { useEffect, useState } from "react";
const CursorImage = ({
  children,
  ref,
}: {
  children: React.ReactNode;
  ref: React.RefObject<HTMLElement | null>;
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref || !ref.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    ref.current.addEventListener("mousemove", handleMouseMove);
    ref.current.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      
      ref?.current?.removeEventListener("mousemove", handleMouseMove);
      ref?.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: position.y,
        left: position.x,
        transform: `translate(-50%, -50%) ${
          visible ? "scale(1)" : "scale(0)"
        }`,
        pointerEvents: "none",
        zIndex: 1000,
        // display: visible ? "block" : "none",
        transition: "transform 0.2s ease-in-out",
      }}
    >
      {children}
    </div>
  );
};

export default CursorImage;
