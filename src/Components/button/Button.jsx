import { Link } from "react-router-dom";

export default function Button({
  text,
  className = "",
  href = "/login",
  onClick,
}) {
  const buttonStyles = `
    inline-flex items-center justify-center
    px-[22px] py-3 text-base leading-5 font-medium font-inter text-[#2E2E35] border-2 border-[#2E2E35] rounded-xl shadow-[3px_3px_0_0_#2E2E35] cursor-pointer transition duration-200
    ${className}
  `;

  return (
    <Link to={href} onClick={onClick} className={buttonStyles}>
      {text}
    </Link>
  );
}
