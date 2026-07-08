import Script from "next/script";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

export function TrackingScripts() {
  return (
    <>
      {gtmId ? (
        <Script id="gtm-loader" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ event: "gtm.js", "gtm.start": new Date().getTime() });
            (function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);})(window,document,"script","dataLayer","${gtmId}");
          `}
        </Script>
      ) : null}
      {ga4Id || googleAdsId ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id ?? googleAdsId}`} strategy="afterInteractive" />
          <Script id="gtag-loader" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag("consent", "default", {
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied",
                analytics_storage: "denied"
              });
              gtag("js", new Date());
              ${ga4Id ? `gtag("config", "${ga4Id}", { anonymize_ip: true });` : ""}
              ${googleAdsId ? `gtag("config", "${googleAdsId}");` : ""}
            `}
          </Script>
        </>
      ) : null}
      {metaPixelId ? (
        <Script id="meta-pixel-config" strategy="afterInteractive">{`window.taxblockMetaPixelId = "${metaPixelId}";`}</Script>
      ) : null}
    </>
  );
}
