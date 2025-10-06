export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Vectoraft',
    url: 'https://vectoraft.in',
    logo: 'https://vectoraft.in/logo.png',
    description: 'Vectoraft delivers exceptional brand design, visual identity, logo design, and creative solutions. Feel the brand, breathe the vision.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'vectoraft@gmail.com',
      contactType: 'Customer Service',
    },
    sameAs: [
      // Add your social media URLs here
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
