import Link from "next/link";

export const Btn1 = ({
  className = "",
  text,
  link = "#",
  samePage = false,
  btn = false,
  type = "button",
}: {
  className?: string;
  text: string;
  link?: string;
  samePage?: boolean;
  btn?: boolean;
  type?: "button" | "submit" | "reset";
}) => {
  const linkClass = `btn btn-white-outline btn-hover-2 block mt-[3pc] uppercase text-center min-w-[146px] ${className}`;
  return btn ? (
    <button type={type} className={linkClass}>
      <div className="wrap">
        {Array(2)
          .fill(0)
          .map((_, i) => (
            <span key={i} className="whitespace-nowrap justify-center">
              {" "}
              {text}
            </span>
          ))}
      </div>
    </button>
  ) : (
    <Link
      href={link}
      target={samePage ? "_self" : "_blank"}
      className={linkClass}
    >
      <div className="wrap">
        {Array(2)
          .fill(0)
          .map((_, i) => (
            <span key={i} className="whitespace-nowrap justify-center">
              {" "}
              {text}
            </span>
          ))}
      </div>
    </Link>
  );
};

export const Btn2 = ({
  //add black for color change
  className = "",
  text,
  link = "#",
}: {
  className?: string;
  text: string;
  link?: string;
}) => {
  return (
    <Link href={link} className={`all-project-btn p-4 !mb-0 ${className}`}>
      {text}
    </Link>
  );
};
