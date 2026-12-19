export default function Button({
  text,
  className = "bg-white",
  href = "#/login",
  onClick,
}) {
  return (
    <a href={href} onClick={onClick}>
      <button
        type="button"
        className={`px-[22px] py-3 text-base leading-5 font-medium font-inter text-[#2E2E35] border-2 border-[#2E2E35] rounded-xl shadow-[3px_3px_0_0_#2E2E35] cursor-pointer ${className}`}
      >
        {text}
      </button>
    </a>
  );
}
