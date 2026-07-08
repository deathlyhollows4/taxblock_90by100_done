export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Taxblock Professional Services Private Limited",
    url: "https://taxblock.in",
    logo: "https://taxblock.in/taxblock-logo.png",
    telephone: "+91-9890080008",
    areaServed: ["IN", "US"],
    serviceType: ["Income tax filing", "GST compliance", "Accounting", "Tax notices", "NRI and foreign asset tax support"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
