import { PolicyText } from '../components/PolicyText';
export function TermsPage() {
  return <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
        <p className="text-gray-600">These are the terms for using our site. This is a placeholder terms page.</p>

        <section id="shipping-returns" className="mt-12 border-t border-gray-100 pt-10">
          <h2 className="text-2xl font-bold mb-6">Shipping & Returns</h2>
          <div className="space-y-8">
            <PolicyText as="h3" headingClassName="text-lg font-semibold mb-3" paragraphClassName="text-gray-600 leading-relaxed mb-4 last:mb-0" />
          </div>
        </section>
      </div>
    </div>;
}
