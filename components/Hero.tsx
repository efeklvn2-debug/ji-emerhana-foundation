import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cover.jpg"
          alt="J.I. Emerhana Foundation - Leadership and Impact"
          fill
          className="object-cover brightness-110"
          priority
        />
        {/* Teal overlay for text readability */}
        <div className="absolute inset-0 bg-primary/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Text Content */}
          <div className="space-y-6 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
              Cultivating Ethical Leadership from the Heart of Delta State
            </h1>
            <p className="text-lg md:text-xl text-white/90 drop-shadow">
              Rooted in Emevor, we empower the next generation of visionaries through principled mentorship and comprehensive academic support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button className="bg-secondary text-neutral-gray px-8 py-3 rounded-lg font-semibold hover:bg-secondary-light transition-colors duration-200 shadow-lg">
                Support Our Mission
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}