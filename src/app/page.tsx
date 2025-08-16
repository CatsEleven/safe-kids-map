"use client";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("./components/map/page"), { ssr: false });

export default function Page() {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <Map />
    </div>
  );
}
