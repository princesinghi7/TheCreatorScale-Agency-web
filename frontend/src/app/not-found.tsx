import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-violet">404</p>
      <h1 className="mt-4">Page not found</h1>
      <p className="mx-auto mt-4 max-w-lg text-slate">
        The page you requested does not exist or may have moved.
      </p>
      <Link href="/" className="btn mt-8">
        Back to home
      </Link>
    </section>
  );
}
