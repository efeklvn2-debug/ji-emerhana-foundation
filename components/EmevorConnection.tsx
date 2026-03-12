export default function EmevorConnection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Map Pin Icon with Gold Ring */}
          <div className="relative flex justify-center mb-6">
            <div className="absolute w-20 h-20 bg-secondary/20 rounded-full animate-pulse"></div>
            <svg className="w-16 h-16 text-secondary relative z-10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray mb-6 relative">
            Our Roots in Emevor
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-secondary"></span>
          </h2>

          <p className="text-lg text-neutral-gray/80 leading-relaxed">
            We believe global leadership begins with local impact. By investing in our home community of Emevor, we create a blueprint for development that fosters progress throughout the Niger Delta.
          </p>
        </div>
      </div>
    </section>
  );
}