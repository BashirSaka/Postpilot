import { Link } from "react-router-dom";

export default function Button({
  text,
  className = "",
  href = "/login",
  onClick,
}) {
  const buttonStyles = `
    relative overflow-hidden inline-flex items-center justify-center
    px-[22px] py-3 text-base leading-5 font-medium font-inter text-[#2E2E35]
    border-2 border-[#2E2E35] rounded-xl shadow-[3px_3px_0_0_#2E2E35] cursor-pointer
    transition-all duration-200
    hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#2E2E35]
    active:translate-x-[3px] active:translate-y-[3px] active:shadow-none
    before:absolute before:inset-0 before:-translate-x-full before:pointer-events-none
    before:bg-linear-to-r before:from-transparent before:via-white/40 before:to-transparent
    before:transition-transform before:duration-700 hover:before:translate-x-full
    ${className}
  `;

  return (
    <Link to={href} onClick={onClick} className={buttonStyles}>
      {text}
    </Link>
  );
}
