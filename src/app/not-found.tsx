import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="font-baloo text-4xl font-bold">404 - Page not found</h1>
      <Link to="/" className="text-orange-primary underline">
        Back to home
      </Link>
    </section>
  );
}
