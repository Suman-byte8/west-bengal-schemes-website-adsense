import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, canonical, type = "website", schema, ogImage }) {
  const siteName = "Scheme Bangla";
  const defaultTitle = "Scheme Bangla - West Bengal Government Schemes Portal";
  const defaultDescription =
    "Explore, search, and apply for government schemes in West Bengal. Find eligibility criteria, required documents, and application links for all major state and central schemes.";
  const defaultImage = "https://schemebangla.com/og-image.jpg"; // Placeholder image URL
  const siteUrl = "https://schemebangla.com";

  const seo = {
    title: title ? `${title} | ${siteName}` : defaultTitle,
    description: description || defaultDescription,
    image: ogImage || defaultImage,
    url: canonical ? `${siteUrl}${canonical}` : siteUrl,
  };

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {canonical && <link rel="canonical" href={seo.url} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seo.url} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      {/* Structured Data */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
