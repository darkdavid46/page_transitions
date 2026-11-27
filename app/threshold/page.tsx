"use client";

import AnimateHeader from "@/components/AnimateHeader";

const Threshold = () => {
    const headingRef = AnimateHeader();

    return (
        <section className="hero threshold">
            <h1 ref={headingRef}>Threshold</h1>
        </section>
    );
};

export default Threshold;