"use client";

import { createElement, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { UserScenarioConfig } from "@/types/radioanalysis";
import ScannerScienceAnimation from "@/components/uplinkAnimations/ScannerScienceAnimation";

type AnimationStep = "gammaImaging" | "radioactivity";

export default function UplinkV2Page() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [animation, setAnimation] = useState<AnimationStep>("gammaImaging");

  // Verify scan completion and assigned scenario exactly as before.
  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      try {
        const end = Number(sessionStorage.getItem("radioanalysis_scan_end"));

        if (!end || Date.now() < end) {
          router.replace("/scan/initialize");
          return;
        }

        const response = await fetch("/api/user/scenario", {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message ?? "Unable to load scenario");
        }

        const scenario = (data.data ?? data) as UserScenarioConfig;
        if (cancelled) return;

        if (scenario.scenarioType === "negative") {
          router.replace("/scan/live");
          return;
        }

        if (scenario.scenarioType === "positive") {
          setAnimation("gammaImaging");
          setReady(true);
          return;
        }

        throw new Error("Invalid scenario assignment");
      } catch (cause) {
        if (!cancelled) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to start scanner animation",
          );
        }
      }
    };

    void check();

    return () => {
      cancelled = true;
    };
  }, [router]);

  // Keep the two complete animated sequences in the same order as the source videos.
  const handleAnimationComplete = useCallback(() => {
    setAnimation((current) => {
      if (current === "gammaImaging") return "radioactivity";

      sessionStorage.setItem("radioanalysis_uplink_complete", "1");
      router.replace("/scan/live");
      return current;
    });
  }, [router]);

  return createElement(
    "main",
    {
      className:
        "fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#070c16] px-3 py-4 sm:px-6",
      onContextMenu: (event: { preventDefault(): void }) =>
        event.preventDefault(),
    },
    ready &&
      !error &&
      createElement(
        "div",
        { className: "w-full" },
        createElement(ScannerScienceAnimation, {
          key: animation,
          animation,
          autoPlay: true,
          showControls: false,
          onComplete: handleAnimationComplete,
          onTimeUpdate: () => {},
          className: "mx-auto w-full",
        }),
      ),
    error &&
      createElement(
        "div",
        {
          role: "alert",
          className:
            "absolute inset-0 z-30 flex items-center justify-center bg-[#070c16] px-6",
        },
        createElement(
          "p",
          { className: "max-w-lg text-center text-red-400" },
          error,
        ),
      ),
  );
}
