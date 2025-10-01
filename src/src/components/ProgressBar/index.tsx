import React, { useEffect, useState } from "react";

interface ProgressBarProps {
  startPoint: number;
  midPoint: number;
  endPoint: number;
  label: number;
}

function formatNumberWithCommas(num: number) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  startPoint,
  midPoint,
  endPoint,
  label,
}) => {
  const TOTAL_RANGE = 2000;

  // Internal states for start/mid/end labels (can be customized or static)
  const [internalStart, setInternalStart] = useState(0);
  const [internalMid, setInternalMid] = useState(10);
  const [internalEnd, setInternalEnd] = useState(20);

  // Current label shown on pointer
  const [internalLabel, setInternalLabel] = useState(0);
  // Bar fill percentage (0 to 100)
  const [barValue, setBarValue] = useState(0);

  // Phase: "fake" animates 0 -> 10 -> 20 with playAnimation class, then switches to "real"
  const [phase, setPhase] = useState<"fake" | "real">("fake");

  // Add/remove CSS animation class
  const [animation, setAnimation] = useState(false);
  // Show bubbles during fake phase only
  const [showBubbles, setShowBubbles] = useState(true);

  // Flag to track if real phase animation started (for controlling reset)
  const [realPhaseStarted, setRealPhaseStarted] = useState(false);

  // Calculate bar percentage for real values (based on label)
  const calculateRealBarValue = (value: number, max: number): number => {
    const remaining = max * 100 - value;
    const res = ((TOTAL_RANGE - remaining) / TOTAL_RANGE) * 100;
    return Math.max(0, Math.min(res, 100));
  };

  // Calculate bar percentage for fake values (0, 10, 20)
  const calculateFakeBarValue = (value: number, max: number): number => {
    return Math.max(0, Math.min((value / max) * 100, 100));
  };

  useEffect(() => {
    const visited = localStorage.getItem("pointVisitedAnim");

    // If label is < 20, skip fake animation and go straight to real phase
    if (label < 2000) {
      setPhase("real")
      setInternalLabel(0); // Ensure label is set to 0 immediately
      setBarValue(0); // Ensure bar value is 0 immediately
      setShowBubbles(false); // Hide bubbles
      setRealPhaseStarted(true); // Prevent real phase animation from resetting
      return;
    }

    if (visited) {
      setPhase("real");
    } else {
      localStorage.setItem("pointVisitedAnim", "true");
      setPhase("fake");
    }
  }, [label]); // Add label to dependency array

  // Handle fake phase animation 0 -> 10 -> 20 with bubble & playAnimation
  useEffect(() => {
    if (phase === "fake") {
      setShowBubbles(true);
      setInternalLabel(0);
      setBarValue(calculateFakeBarValue(0, 20));

      const t1 = setTimeout(() => {
        setInternalLabel(10);
        setBarValue(calculateFakeBarValue(10, 20));
      }, 500);

      const t2 = setTimeout(() => {
        setInternalLabel(20);
        setBarValue(calculateFakeBarValue(20, 20));
        setAnimation(true); // trigger CSS animation class here
      }, 1000);

      const t3 = setTimeout(() => {
        setShowBubbles(false);
      }, 1800);

      const t4 = setTimeout(() => {
        setAnimation(false);
        setPhase("real");
      }, 2000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [phase]);

  // Handle real phase bar animation: Reset to 0, then animate to actual label
  useEffect(() => {
    if (phase === "real") {
      // reset flag so every time label changes we can animate again
      setRealPhaseStarted(false);
    }
  }, [label, phase]);

  useEffect(() => {
    if (phase === "real" && !realPhaseStarted) {
      setRealPhaseStarted(true);

      // update dots
      setInternalStart(startPoint);
      setInternalMid(midPoint);
      setInternalEnd(endPoint);

      // Step 1: Reset bar & label to 0 for visual reset
      setInternalLabel(0);
      setBarValue(0);
      setShowBubbles(false);

      // Step 2: Animate to actual label after short delay
      setTimeout(() => {
        setInternalLabel(label);
        setBarValue(calculateRealBarValue(label, endPoint));
      }, 1000); // delay 100ms to ensure reset rendered

      // return () => clearTimeout(timeout);
    }
  }, [phase, label, startPoint, midPoint, endPoint, realPhaseStarted]);

  return (
    <div>
      <div className={`relative py-8 ${animation ? "playAnimation" : ""}`}>
        {/* Label */}
        <div
          className="text-brandBlack text-[14px] font-bold absolute top-0 transition-all duration-500 ease-in-out"
          style={{
            left: `${barValue >= 95 ? 80 : barValue - 2}%`,
          }}
        >
          {formatNumberWithCommas(internalLabel)} Pts
        </div>

        {/* Pointer */}
        <div
          className={`text-brandBlack ${
            barValue > 1 ? "w-[6px]" : "w-[0]"
          } bg-brandPrimary h-[15px] absolute top-[20px] rounded-t-md transition-all duration-500 ease-in-out`}
          style={{
            left: `${
              barValue >= 98 ? 98 : barValue <= 2 ? 0.5 : barValue - 2
            }%`,
          }}
        ></div>

        {/* Track */}
        <div className="w-full bg-grey350 h-[6px] rounded-full relative overflow-hidden">
          <div
            className="bg-brandPrimary h-full transition-all duration-500 ease-in-out"
            style={{ width: `${barValue < 100 ? barValue : 100}%` }}
          ></div>
        </div>

        {/* Start Dot */}
        <div
          className={`absolute top-1/2 left-[10px] -translate-y-1/2 transition-all duration-500 ease-in-out ${
            barValue >= 8
              ? "w-[22px] h-[22px] border-brandPrimary bg-brandWhite"
              : "bg-grey350 w-[18px] h-[18px] border-transparent"
          } rounded-full border-solid border-4`}
        ></div>
        <div className="absolute bottom-0 text-brandBlack font-bold text-[14px] left-[10px]">
          ${internalStart}
        </div>

        {/* Mid Dot */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out ${
            barValue >= 50
              ? "w-[22px] h-[22px] border-brandPrimary bg-brandWhite"
              : "bg-grey350 w-[18px] h-[18px] border-transparent"
          } rounded-full border-solid border-4`}
        ></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-brandBlack font-bold text-[14px]">
          ${internalMid}
        </div>

        {/* End Dot */}
        <div
          className={`absolute top-1/2 right-[10px] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-in-out ${
            barValue >= 90
              ? "w-[22px] h-[22px] border-brandPrimary bg-brandWhite"
              : "bg-grey350 w-[18px] h-[18px] border-transparent"
          } rounded-full border-solid border-4`}
        ></div>
        <div className="absolute bottom-0 text-brandBlack font-bold text-[14px] right-[15px]">
          ${internalEnd}
        </div>

        {/* Bubbles */}
        {showBubbles &&
          [...Array(14)].map((_, i) => (
            <i key={i} className={`bubble bubble-${i + 1}`}></i>
          ))}
      </div>
    </div>
  );
};
