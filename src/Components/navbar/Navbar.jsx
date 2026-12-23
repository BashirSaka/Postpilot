import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../button/Button";
import logoImage from "../../assets/Vector.png";

function NavItems({ onLinkClick }) {
  const navigate = useNavigate();

  function handleNavigation(e) {
    const path = e.target.value;

    if (path) {
      navigate(path);
      e.target.value = "";
      onLinkClick?.();
    }
  }

  return (
    <>
      {/* Resources dropdown */}
      <li>
        <select
          className="outline-none cursor-pointer hover:text-[#02A99B]"
          defaultValue=""
          onChange={handleNavigation}
          aria-label="Resources"
        >
          <option value="" disabled hidden>
            Resources
          </option>
          <option value="/blog">Blog</option>
          <option value="/guides">Guides</option>
        </select>
      </li>

      {/* Successful stories */}
      <li className="hover:text-[#02A99B]">
        <Link to="/#resources" onClick={onLinkClick}>
          Successful stories
        </Link>
      </li>

      {/* Company dropdown */}
      <li>
        <select
          className="outline-none cursor-pointer hover:text-[#02A99B]"
          defaultValue=""
          onChange={handleNavigation}
          aria-label="Company"
        >
          <option value="" disabled hidden>
            Company
          </option>
          <option value="/about">About Us</option>
          <option value="/contact">Contacts</option>
        </select>
      </li>

      {/* Pricing */}
      <li className="hover:text-[#02A99B]">
        <Link to="/pricing" onClick={onLinkClick}>
          Pricing
        </Link>
      </li>
    </>
  );
}


function AuthButtons({ onLinkClick }) {
  return (
    <>
      <Button
        text="Login"
        href="/login"
        onClick={onLinkClick}
        className="bg-white hover:-skew-x-12 active:skew-x-6"
      />

      <Button
        text="Create free account"
        href="/signup"
        onClick={onLinkClick}
        className="bg-orange-600 text-white hover:-skew-x-3 active:skew-x-3"
      />
    </>
  );
}


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white mt-[15px]">
      <nav className="flex items-center justify-between px-4 md:px-12 py-2">
        {/* Logo */}
        <Link to="/" onClick={closeMenu}>
          <img
            src={logoImage}
            alt="PostPilot logo"
            className="w-32 cursor-pointer"
          />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6 cursor-pointer">
          <NavItems />

          <li className="flex gap-4">
            <AuthButtons />
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2E2E35"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {isOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-5 px-8 pb-6 cursor-pointer">
          <NavItems onLinkClick={closeMenu} />

          <li className="flex flex-col gap-4">
            <AuthButtons onLinkClick={closeMenu} />
          </li>
        </ul>
      )}
    </header>
  );
}

// import { useState } from "react";
// import Button from "../button/Button";
// import logoImage from "../../assets/Vector.png";

// function NavItems({ onLinkClick }) {
//   return (
//     <>
//       <li>
//         <select
//           className="outline-none cursor-pointer hover:text-[#02A99B]"
//           name="Resources"
//           defaultValue=""
//           onChange={(e) => {
//             if (e.target.value) {
//               document
//                 .getElementById("resources")
//                 ?.scrollIntoView({ behavior: "smooth" });
//               e.target.value = ""; // reset so the same option can be picked again
//               onLinkClick?.(); // closes the mobile menu (does nothing on desktop)
//             }
//           }}
//         >
//           <option value="" disabled hidden>
//             Resources
//           </option>
//           <option value="blog">Blog</option>
//           <option value="guides">Guides</option>
//         </select>
//       </li>
//       <li className="hover:text-[#02A99B]">
//         <a href="#resources">Successful stories</a>
//       </li>
//       <li>
//         <select
//           className="outline-none cursor-pointer hover:text-[#02A99B]"
//           name="Company"
//           defaultValue=""
//           onChange={(e) => {
//             if (e.target.value) {
//               document
//                 .getElementById("contact")
//                 ?.scrollIntoView({ behavior: "smooth" });
//               e.target.value = ""; // reset so the same option can be picked again
//               onLinkClick?.(); // closes the mobile menu (does nothing on desktop)
//             }
//           }}
//         >
//           <option value="" disabled hidden>
//             Company
//           </option>
//           <option value="About Us"> About Us</option>
//           <option value="Contacts">Contacts</option>
//         </select>
//       </li>
//       <li className="hover:text-[#02A99B]">
//         <a href="#pricing">Pricing</a>
//       </li>
//     </>
//   );
// }

// function AuthButtons() {
//   return (
//     <>
//       <Button
//         text="Login"
//         className="bg-white hover:-skew-x-12 active:skew-x-6"
//       />
//       <Button
//         text="Create free account"
//         className="bg-orange-500 text-white hover:-skew-x-3 active:skew-x-3"
//       />
//     </>
//   );
// }

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="bg-white mt-[15px]">
//       <nav className="flex items-center justify-between px-4 md:px-12 py-2">
//         {/* Logo */}
//         <img
//           src={logoImage}
//           alt="PostPilot logo"
//           className="w-32 cursor-pointer"
//         />

//         {/* Desktop menu: hidden on mobile, flex from 768px up */}
//         <ul className="hidden md:flex items-center gap-6 cursor-pointer">
//           <NavItems />
//           <li className="flex gap-4">
//             <AuthButtons />
//           </li>
//         </ul>

//         {/* Hamburger: visible on mobile, hidden from 768px up */}
//         <button
//           className="md:hidden cursor-pointer"
//           onClick={() => setIsOpen(!isOpen)}
//           aria-label="Toggle menu"
//           aria-expanded={isOpen}
//         >
//           <svg
//             width="28"
//             height="28"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="#2E2E35"
//             strokeWidth="2"
//             strokeLinecap="round"
//           >
//             {isOpen ? (
//               <path d="M6 6l12 12M18 6L6 18" />
//             ) : (
//               <path d="M4 6h16M4 12h16M4 18h16" />
//             )}
//           </svg>
//         </button>
//       </nav>

//       {/* Mobile menu: only exists when open, and only on mobile */}
//       {/* Mobile menu */}
//       {isOpen && (
//         <ul className="md:hidden flex flex-col gap-5 px-8 pb-6 cursor-pointer">
//           <NavItems onLinkClick={() => setIsOpen(false)} />
//           <li className="flex flex-col gap-4">
//             <AuthButtons />
//           </li>
//         </ul>
//       )}
//     </header>
//   );
// }
