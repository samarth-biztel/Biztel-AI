import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';

export function Products() {
  return (
    <section id="products" aria-labelledby="products-heading" className="border-b border-line bg-surface text-ink">
      <div className="container-x py-24 lg:py-28">
        <Reveal>
          <h2 id="products-heading" className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            Explore our products
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-12">
          <Reveal className="min-w-0">
            <div>
              <div className="relative aspect-video overflow-hidden border border-line bg-muted">
                <video
                  className="h-full w-full object-cover"
                  controls
                  muted
                  preload="metadata"
                  poster="/videos/ai_supervisor_poster.jpg"
                  aria-label="AI Supervisor explanation video"
                >
                  <source src="/videos/AI_Supervisor_Explanation_v6.mp4" type="video/mp4" />
                </video>
              </div>
              <Link href="/products/ai-supervisor" aria-label="Explore AI Supervisor" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent">
                <h3 className="mt-7 font-display text-3xl font-extrabold sm:text-4xl">AI Supervisor</h3>
                <p className="mt-4 text-lg leading-8 text-steel-300">Real-time intelligence for production execution.</p>
              </Link>
            </div>
          </Reveal>

          <Reveal className="min-w-0" delay={0.1}>
            <div>
              <div className="relative aspect-video overflow-hidden border border-line bg-muted">
                <video
                  className="h-full w-full object-cover"
                  controls
                  muted
                  preload="metadata"
                  poster="/videos/ai_teammates_poster.jpg"
                  aria-label="AI Teammates demo video"
                >
                  <source src="/videos/AI_Teammate_Demo.mp4" type="video/mp4" />
                </video>
              </div>
              <Link href="/ai-teammates" aria-label="Explore AI Teammates" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-accent">
                <h3 className="mt-7 font-display text-3xl font-extrabold sm:text-4xl">AI Teammates</h3>
                <p className="mt-4 text-lg leading-8 text-steel-300">Copilot agents for factory engineers</p>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
