"use client";

import AnimateHeader from "@/components/AnimateHeader";

const Sanctum = () => {
    const headingRef = AnimateHeader();

    return (
        <section className="hero sanctum">
            <h1 ref={headingRef}>Sanctum</h1>
        </section>
    );
};

export default Sanctum;