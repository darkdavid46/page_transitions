"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

export default function AnimateHeader(){
    const headingRef = useRef<HTMLHeadingElement | null>(null);

    useGSAP(() => {
    if (!headingRef.current) return;
    gsap.set(headingRef.current, { opacity: 0, y: 150 });

    gsap.to(headingRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        delay: 0.5,
        ease: "power3.out",
    });
    }, []);

    return headingRef
}