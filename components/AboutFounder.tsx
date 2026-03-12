import Image from 'next/image';

export default function AboutFounder() {
  return (
    <section id="founder" className="py-16 bg-neutral-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Portrait */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="relative aspect-[3/4] rounded-lg shadow-2xl overflow-hidden">
                <Image
                  src="/images/emerhana.jpg"
                  alt="J.I. Emerhana - Founder"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
              {/* Label below image */}
              <div className="text-center mt-6">
                <h3 className="text-2xl font-bold text-neutral-gray">J.I. Emerhana</h3>
                <p className="text-secondary font-semibold mt-1">Founder</p>
              </div>
            </div>
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray">
              J.I. Emerhana: A Vision for Service
            </h2>

            <p className="text-lg text-neutral-gray/80 leading-relaxed">
              A pillar of community development in Delta State, J.I. Emerhana bridges traditional wisdom with modern excellence. His life's work is dedicated to ensuring the youth of today become the principled leaders of tomorrow.
            </p>

            <div className="pt-4">
              <div className="flex items-center gap-2 text-secondary font-semibold">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Rooted in Emevor, Impacting Delta State</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}