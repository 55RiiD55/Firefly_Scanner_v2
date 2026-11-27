"use client";

import UplinkAnimation from "../../../components/uplinkAnimations/UplinkAnimation";
import ScannerScienceAnimation from "../../../components/uplinkAnimations/ScannerScienceAnimation";

function handleComplete() {
  // console.log("Uplink animation completed");
}

export default function UplinkAnim() {
  return (
    <>
      <UplinkAnimation
        variant="gamma-imaging"
        duration={30000}
        autoPlay
        onComplete={handleComplete}
      />
      <UplinkAnimation variant="nuclear-decay" duration={30000} autoPlay />
      <ScannerScienceAnimation
        animation="gammaImaging"
        autoPlay={false}
        onComplete={() => {}}
        onTimeUpdate={() => {}}
      />
      <ScannerScienceAnimation
        animation="radioactivity"
        autoPlay={false}
        onComplete={() => {}}
        onTimeUpdate={() => {}}
      />
    </>
  );
}
