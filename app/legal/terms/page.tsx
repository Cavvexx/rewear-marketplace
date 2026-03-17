export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="border-l-4 border-brand pl-8">
        <h1 className="text-6xl font-black uppercase italic tracking-tighter mb-4">
          Protocol <span className="text-brand">v1.0.</span>
        </h1>
        <p className="font-bold text-gray-400 uppercase tracking-widest text-xs mb-16">
          Last Updated: March 2026 // System Reference: REW-LEGAL-001
        </p>
      </div>

      <div className="space-y-12">
        {[
          { title: "01. User Eligibility", content: "Access to the Rewear archive is restricted to authorized agents over the age of 18. Identity verification may be required for high-value asset transfers." },
          { title: "02. Listing Standards", content: "All gems must be represented accurately. Use of digital manipulation to hide defects in vintage apparel is strictly prohibited and results in immediate ban." },
          { title: "03. Transaction Security", content: "Our blueprint for security involves an escrow protocol. Funds are released only upon verification of asset delivery and quality match." }
        ].map((item) => (
          <section key={item.title} className="neo-card p-8 bg-white border-[3px]">
            <h3 className="font-black uppercase italic text-xl mb-4 text-brand">
              {item.title}
            </h3>
            <p className="font-bold text-gray-600 uppercase text-xs leading-loose tracking-tight">
              {item.content}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}