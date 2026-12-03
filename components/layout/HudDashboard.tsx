import LeftProfileSidebar from "./LeftProfileSidebar";
import HolographicWindowStage from "@/components/os/HolographicWindowStage";

export default function HudDashboard() {
  return (
    <div className="hud-grid-bg min-h-screen w-full text-text">
      <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[390px_1fr]">
        <LeftProfileSidebar />
        <main className="px-3 pt-4 pb-2 sm:px-5 lg:px-5 lg:pt-4 lg:pb-2">
          <HolographicWindowStage />
        </main>
      </div>
    </div>
  );
}
