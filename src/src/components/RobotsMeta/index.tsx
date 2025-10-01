import React from "react";

const RobotsMeta: React.FC = () => {
  const robotsContent =
    process?.env?.NEXT_PUBLIC_ROBOTS_TAG === "true"
      ? "noindex, nofollow"
      : "index, follow";

  return robotsContent.length > 0 ? (
    <meta name="robots" content={robotsContent} />
  ) : (
    <></>
  );
};

export default RobotsMeta;
