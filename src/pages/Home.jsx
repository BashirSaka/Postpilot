import {
  Hero,
  Section1,
  Section2,
  Section3,
  Section4,
  Section5,
  Section6,
  Section7,
} from "../Components";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const sectionId = hash.substring(1);

      requestAnimationFrame(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
    </>
  );
}

export default Home;