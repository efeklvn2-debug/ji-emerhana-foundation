export default function EducationalSupport() {
  const tiers = [
    {
      title: "Primary Education",
      description: "Building the foundation of literacy and character.",
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
    },
    {
      title: "Secondary Education",
      description: "Preparing youth for civic and academic excellence.",
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
    },
    {
      title: "Tertiary Education",
      description: "Empowering university students to become the professionals of tomorrow.",
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
    },
  ];

  return (
    <section id="education" className="py-16 bg-neutral-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray mb-4">
            Investing in Academic Excellence
          </h2>
          <p className="text-lg text-neutral-gray/80 max-w-3xl mx-auto">
            The Foundation is dedicated to the advancement of talented indigenes, providing formal education support across all academic levels:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-200 border-t-4 border-secondary">
              <div className="text-secondary mb-4">
                {tier.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-gray mb-3">
                {tier.title}
              </h3>
              <p className="text-neutral-gray/70">
                {tier.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}