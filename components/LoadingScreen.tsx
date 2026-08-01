"use client";

interface Props {
  hidden: boolean;
}

export default function LoadingScreen({ hidden }: Props) {
  return (
    <div
      className={`loading-screen${hidden ? " hidden" : ""}`}
      aria-hidden="true"
    >
      <div className="loading-logo">YG</div>
      <div className="loading-bar">
        <div className="loading-bar-fill" />
      </div>
    </div>
  );
}
