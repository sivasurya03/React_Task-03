import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-7xl font-black text-primary">404</p>
      <p className="mt-2 text-lg font-semibold">Page not found</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
      <Button asChild className="mt-6"><Link href="/dashboard">Back to Dashboard</Link></Button>
    </div>
  );
}
