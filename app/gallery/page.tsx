import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function GalleryPage() {
  const galleryItems = [
    { id: 1, title: 'Community Outreach', category: 'Events', image: '/images/gallery/image_1_1773279346943.jpg' },
    { id: 2, title: 'Scholarship Award Ceremony', category: 'Education', image: '/images/gallery/image_1_1773279582249.jpg' },
    { id: 3, title: 'Emevor Community', category: 'Places', image: '/images/gallery/image_1_1773280005488.jpg' },
    { id: 4, title: 'Leadership Workshop', category: 'Programs', image: '/images/gallery/image_1_1773280208625.jpg' },
    { id: 5, title: 'School Renovation', category: 'Projects', image: '/images/gallery/image_1_1773279346943.jpg' },
    { id: 6, title: 'Mentorship Session', category: 'Programs', image: '/images/gallery/image_1_1773279582249.jpg' },
    { id: 7, title: 'Annual Gala', category: 'Events', image: '/images/gallery/image_1_1773280005488.jpg' },
    { id: 8, title: 'Student Testimonials', category: 'Stories', image: '/images/gallery/image_1_1773280208625.jpg' },
    { id: 9, title: 'Foundation Team', category: 'People', image: '/images/gallery/image_1_1773279346943.jpg' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark py-20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Gallery
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Capturing moments of impact, transformation, and community pride.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 bg-neutral-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-200 group cursor-pointer"
                >
                  {/* Actual Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-4">
                    <span className="inline-block bg-secondary text-neutral-gray text-xs font-semibold px-2 py-1 rounded-full mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-gray">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Instructions */}
            <div className="mt-12 p-6 bg-white rounded-lg shadow-md border-l-4 border-secondary">
              <h3 className="text-xl font-bold text-neutral-gray mb-2">
                Adding Your Photos
              </h3>
              <p className="text-neutral-gray/80">
                To add your own images, place them in the <code className="bg-neutral-background px-2 py-1 rounded text-sm">public/images/gallery/</code> folder and update the gallery items in this page with your image file names using Next.js Image component.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}