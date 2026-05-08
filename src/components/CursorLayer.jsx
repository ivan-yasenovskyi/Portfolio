import React from "react";
import { useCursor } from "../hooks/useCursor";

const CursorLayer = () => {
  const { dotRef, ringRef, spotRef } = useCursor();

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full
                   pointer-events-none z-[9999]
                   shadow-[0_0_12px_rgba(163,230,53,0.5)]"
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-accent rounded-full
                   pointer-events-none z-[9999] opacity-50"
      />

      <div
        ref={spotRef}
        className="spotlight fixed inset-0 pointer-events-none z-[1]"
      />
    </>
  );
};

export default CursorLayer;
