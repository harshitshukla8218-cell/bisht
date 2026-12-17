import { notFound } from "next/navigation";

const pages: Record<string, { title: string; eyebrow: string; copy: string }> = {
  "our-story": { title: "Rooted in the Mountains", eyebrow: "Our Story", copy: "Bisht Naturals celebrates the familiar flavours of Uttarakhand through a thoughtful, premium digital experience." },
  "himalayan-roots": { title: "The Taste of Our Roots", eyebrow: "Himalayan Roots", copy: "An editorial destination for verified Uttarakhand culture, traditions and responsible Himalayan food stories." },
  reviews: { title: "Loved Beyond the Mountains", eyebrow: "Customer Reviews", copy: "Verified customer stories and approved Instagram reels will be displayed here." },
  contact: { title: "Talk to Bisht Naturals", eyebrow: "Contact Us", copy: "WhatsApp: +91 9286255771" },
  faq: { title: "Frequently Asked Questions", eyebrow: "Help", copy: "Product, delivery and order questions can be confirmed directly with Bisht Naturals on WhatsApp." },
  "bulk-orders": { title: "Bulk & Corporate Orders", eyebrow: "For thoughtful gifting", copy: "Share your gifting requirement on WhatsApp for availability and a personalised conversation." },
  shipping: { title: "Shipping Policy", eyebrow: "Policies", copy: "Delivery areas, timelines and shipping charges will be published after merchant confirmation." },
  refunds: { title: "Refund & Cancellation", eyebrow: "Policies", copy: "Refund and cancellation terms are being finalised and will be published in final policy text." },
  privacy: { title: "Privacy Policy", eyebrow: "Policies", copy: "Your personal information is used to provide website and ordering services, subject to the final privacy terms." },
  terms: { title: "Terms & Conditions", eyebrow: "Policies", copy: "Store terms will be published before accepting live commercial orders." },
  checkout: { title: "Secure Checkout", eyebrow: "Demo Mode", copy: "Live payments are not enabled. Use WhatsApp checkout or configure Razorpay credentials on the secure server." },
  track: { title: "Track Your Order", eyebrow: "Order Status", copy: "Enter the tracking reference shared by Bisht Naturals to receive order updates." },
  account: { title: "Customer Account", eyebrow: "Welcome", copy: "Customer sign-in and order history can be enabled with Supabase Authentication." },
  admin: { title: "Admin Dashboard", eyebrow: "Restricted", copy: "Administrative product and order tools require secure Supabase authentication and role-based access." },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return (
    <main className="content-page">
      <a className="content-back" href="/">← Bisht Naturals</a>
      <div className="content-card">
        <small>{page.eyebrow}</small>
        <h1>{page.title}</h1>
        <p>{page.copy}</p>
        <a className="content-whatsapp" href="https://wa.me/919286255771" target="_blank" rel="noreferrer">Contact on WhatsApp</a>
      </div>
    </main>
  );
}
