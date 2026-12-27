import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-brand-light">
      <div className="container-page flex min-h-[70vh] flex-col justify-center py-24">
        <p className="w-extra tabular text-[clamp(5rem,16vw,12rem)] font-extrabold leading-none tracking-[-0.05em] text-brand-dark/15">
          404
        </p>
        <h1 id="nf-title" className="t-h2 mt-2">
          Page not found
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-brand-dark">
          The page you are looking for has moved or never existed. Our courses are all still
          here.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/#courses" className="btn-primary">
            Browse Courses
          </Link>
          <Link href="/#home" className="btn-dark">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
