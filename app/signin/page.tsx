"use client";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function SignIn() {
  return (
    <section className="bg-sky">
      <div className="shell py-20 lg:py-32">
        <h1 className="h-section">Sign in</h1>
        <button type="button" onClick={() => signIn("google", { callbackUrl: "/" })} className="btn mt-9 gap-3 bg-white text-ink hover:bg-sun">
          <Image src="/assets/google-icon.svg" alt="" width={24} height={24} />
          Continue with Google
        </button>
      </div>
    </section>
  );
}
