import { useLocation } from "react-router-dom";

export function PlaceholderPage({ title }: { title: string }) {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-8 text-center">
      <h1 className="text-2xl font-semibold text-white">{title}</h1>
      <p className="mt-2 max-w-md text-mixr-muted">
        This area is a scaffold route for{" "}
        <code className="text-mixr-accent">{pathname}</code>.
      </p>
    </div>
  );
}
