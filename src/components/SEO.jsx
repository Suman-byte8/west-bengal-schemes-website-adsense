import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, canonical, type = "website", schema, ogImage, noindex = false }) {
  const siteName = "Scheme Bangla";
  const defaultTitle = "Scheme Bangla - West Bengal Government Schemes Portal";
  const defaultDescription =
    "Explore useful, regularly reviewed information about West Bengal government welfare schemes, eligibility, benefits, and official sources.";
  const defaultImage = "https://schemebangla.com/og-image.svg";
  const siteUrl = "https://schemebangla.com";

  const seo = {
    title: title ? `${title} | ${siteName}` : defaultTitle,
    description: description || defaultDescription,
    image: ogImage || defaultImage,
    url: canonical ? `${siteUrl}${canonical}` : siteUrl,
  };

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="robots" content={noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large"} />
      {canonical && <link rel="canonical" href={seo.url} />}

      <meta property="og:type" content={type} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:site_name" content={siteName} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seo.url} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
