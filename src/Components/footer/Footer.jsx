import {ArrowUp} from "lucide-react"
import LogoFooter from "../../assets/LogoFooter.png";
import logoImage from "../../assets/Vector.png";
import Button from "../button/Button";
export default function Footer() {
    return (
      <footer className="px-8 bg-white pt-10 md:pt-20 pb-8" id="contact">
        <div className="flex flex-col md:flex-row justify-between gap-6 pb-24">
          {/* Logo and text container */}
          <div className="flex flex-col gap-8">
            <img
              src={LogoFooter}
              className="w-40 h-full"
              alt="Logo with a huge text Eco Friendly"
            />
            <p className="text-[#58595D] font-medium">
              Our paper is sourced from FSC-certified <br /> mills. We plant
              enough trees to more than <br /> double our paper usage.
            </p>
          </div>
          {/* Link1 Container (Company) */}
          <div className="flex flex-col gap-6">
            <a href="" className="font-bold text-[#2E2F35]">
              Company
            </a>
            <a
              href=""
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              About us
            </a>
            <a
              href=""
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Partner program
            </a>
            <a
              href="#career"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Career
            </a>
            <a
              href="#contact"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Contact us
            </a>
            <a
              href=""
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Privacy Policy
            </a>
          </div>
          {/* Link2 container (Pricing) */}
          <div className="flex flex-col gap-6">
            <p className="text-white" disabled>
              Company
            </p>
            <a
              href="#"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Pricings
            </a>
            <a
              href="#Review"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Direct Mail Academy
            </a>
            <a
              href="#resources"
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Success stories
            </a>
            <a
              href=""
              className="text-[#2E2F35] hover:text-[#009387] transition-ease-in"
            >
              Terms & Conditions
            </a>
          </div>
          {/* Link 3 container (Contact) */}
          <div className="flex flex-col gap-6">
            <p className="font-bold">Contact</p>
            <a
              href="mailto:support@postpilot.com"
              className="text-[#2E2F35] hover:text-[#] transition-ease-in"
            >
              support@postpilot.com
            </a>
            <p>
              Printed with ❤️️️ at our facility in South <br /> Carolina.
            </p>
            <a href="#" className="flex gap-1 border w-fit rounded-md shadow p-2">Back to top <ArrowUp/> </a>
          </div>
        </div>

        {/* Last container on footer */}
        <div className="flex flex-col md:flex-row justify-between">
          {/* Div holding images and text */}
          <div className="flex flex-col gap-6 md:gap-4">
            <img src={logoImage} className="w-[100px]" alt="Company Logo" />
            <p className="text-[#58595D]">
              © 2022 PostPilot, Inc. All rights reserved.
            </p>
          </div>
          {/* div holding buttons */}
          <div className="mt-4 flex flex-col gap-8 md:flex-row md:gap-3">
            <Button
              text="Login"
              className="bg-white hover:-skew-x-12 active:skew-x-6"
            />
            <Button
              text="Create free account"
              className="bg-[#FF6D2C] text-white hover:-skew-x-3 active:skew-x-3"
            />
          </div>
        </div>
      </footer>
    );
}