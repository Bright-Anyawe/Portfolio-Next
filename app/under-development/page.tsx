import Link from "next/link";

export default function UnderDevelopment() {
  return (
    <section className="bg-sky">
      <div className="shell py-20 lg:py-32">
        <h1 className="h-section">This page is not ready yet</h1>
        <p className="lead mt-6">I am still building it. The rest of the site is open.</p>
        <Link href="/" className="btn-ink mt-9">Go to the home page</Link>
      </div>
    </section>
  );
}
