import { useLocation } from "react-router-dom";

import { MobilePageChrome } from "@/components/layout/MobilePageChrome";

export function PlaceholderPage({ title }: { title: string }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen">
      <MobilePageChrome title={title} />
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-6 text-center lg:min-h-[60vh]">
        <h1 className="hidden text-2xl font-semibold text-white lg:block">{title}</h1>
      <p className="mt-2 max-w-md text-mixr-muted">
        This area is a scaffold route for{" "}
        <code className="text-mixr-accent">{pathname}</code>.
      </p>
      </div>
    </div>
  );
}
