export default function SuccessStories() {
  const stories = [
    {
      name: "Oghenero P.",
      quote: "The foundation's support allowed me to focus on my WAEC exams without the fear of being sent home for fees.",
      badge: "Secondary Support",
      badgeColor: "bg-primary",
    },
    {
      name: "Blessing E.",
      quote: "Through the mentorship program in Emevor, I gained the confidence to apply for a Law degree.",
      badge: "Tertiary Support",
      badgeColor: "bg-secondary",
    },
    {
      name: "Kelvin A.",
      quote: "Starting from primary school, the J.I. Emerhana Foundation has been the backbone of my academic journey.",
      badge: "Full Scholarship",
      badgeColor: "bg-primary",
    },
  ];

  return (
    <section id="impact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-neutral-gray/80">
            Real impact, real transformation in the lives of Emevor indigenes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 border-b-4 border-secondary text-center">
              {/* Circular Portrait Placeholder with Gold Border */}
              <div className="relative w-24 h-24 mx-auto mb-4 rounded-full p-1 bg-gradient-to-br from-secondary to-secondary-dark" style={{ background: 'linear-gradient(to bottom right, #F78E05, #E67D00)' }}>
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>

              <h3 className="text-xl font-bold text-neutral-gray mb-2">
                {story.name}
              </h3>

              <p className="text-neutral-gray/70 italic mb-4">
                "{story.quote}"
              </p>

              <span className={`inline-block ${story.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm`}>
                {story.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}