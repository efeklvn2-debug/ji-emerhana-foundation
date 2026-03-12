import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function DonatePage() {
  const donationOptions = [
    {
      amount: '₦10,000',
      impact: 'Provides school supplies for 5 primary students',
      icon: '📚',
    },
    {
      amount: '₦25,000',
      impact: 'Covers one semester tuition for a secondary student',
      icon: '🎓',
    },
    {
      amount: '₦50,000',
      impact: 'Supports a university student for a full academic year',
      icon: '🏆',
    },
    {
      amount: '₦100,000',
      impact: 'Funds a complete scholarship for a tertiary student',
      icon: '🌟',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-primary-dark py-20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Support Our Mission
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
              Your contribution empowers the next generation of ethical leaders in Emevor and beyond.
            </p>
          </div>
        </section>

        {/* Donation Options */}
        <section className="py-16 bg-neutral-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray mb-4">
                Choose Your Impact
              </h2>
              <p className="text-lg text-neutral-gray/80">
                Every donation makes a difference. Select an amount that fits your giving level.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {donationOptions.map((option, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 text-center border-2 border-transparent hover:border-secondary">
                  <div className="text-4xl mb-4">{option.icon}</div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{option.amount}</h3>
                  <p className="text-neutral-gray/70">{option.impact}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <button className="bg-secondary text-neutral-gray px-12 py-4 rounded-lg font-bold text-lg hover:bg-secondary-light transition-colors duration-200 shadow-lg transform hover:scale-105">
                Donate Now
              </button>
              <p className="mt-4 text-sm text-neutral-gray/60">
                Secure payment via bank transfer, card, or mobile money
              </p>
            </div>
          </div>
        </section>

        {/* Bank Details */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-gray text-center mb-8">
              Bank Transfer Details
            </h2>
            <div className="bg-neutral-background p-8 rounded-lg shadow-md">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-primary mb-2">Account Name:</h3>
                  <p className="text-lg text-neutral-gray">J.I. Emerhana Foundation</p>
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-2">Bank Name:</h3>
                  <p className="text-lg text-neutral-gray">[Bank Name]</p>
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-2">Account Number:</h3>
                  <p className="text-lg font-mono text-neutral-gray">[Account Number]</p>
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-2">SWIFT/BIC:</h3>
                  <p className="text-lg font-mono text-neutral-gray">[SWIFT Code]</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-secondary/20 border border-secondary rounded-lg">
                <p className="text-sm text-neutral-gray/80">
                  <strong>Note:</strong> After making your transfer, please send a notification to our email with your donation details for acknowledgment and receipt.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact for Donations */}
        <section className="py-12 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Questions About Donating?
            </h2>
            <p className="text-lg opacity-90 mb-6">
              Contact our donation coordinator for assistance or to discuss corporate partnerships.
            </p>
            <a
              href="mailto:donations@jiemerhana.org"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-neutral-background transition-colors duration-200"
            >
              Email Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}