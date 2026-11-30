import { LiveMosaic } from "@/components/LiveMosaic";
import { Button, Headline } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <span className="label text-coral">404</span>
        <Headline as="h1" lead="This page is out of service." accent="We're on it." />
        <p className="m-0 text-[18px] text-body">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/services" variant="outline">Browse services</Button>
        </div>
      </div>
      <LiveMosaic className="mx-auto w-full max-w-[360px]" />
    </section>
  );
}
