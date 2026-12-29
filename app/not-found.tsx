import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-sun">
      <div className="shell py-20 lg:py-32">
        <h1 className="h-page">You are outside the fence</h1>
        <p className="lead mt-7">There is no page at this address.</p>
        <Link href="/" className="btn-ink mt-9">Go to the home page</Link>
      </div>
    </section>
  );
}
