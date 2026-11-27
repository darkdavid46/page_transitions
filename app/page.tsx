"use client";

import AnimateHeader from "@/components/AnimateHeader";

const Genesis = () => {
  const headingRef = AnimateHeader();

  return (
    <section className="hero genesis">
      <h1 ref={headingRef}>Genesis</h1>
    </section>
  );
};

export default Genesis;