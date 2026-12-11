import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Open_Sans, Charmonman } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import { getServices } from "@/services/httpServices";
import { transformMegaMenu } from "@/components/MegaMenu/utils/helpers";
import ThemeProviderWrapper from "@/theme/ThemeProviderWrapper";
import ThemeRegistry from "@/theme/ThemeRegistry";
import Footer from "@/components/layout/Footer";
import { FooterData } from "@/types/footer";
import ScrollManager from "@/components/common/ScrollManager";
import Script from "next/script";
import { FormPopupProvider } from "@/context/FormPopupContext";
import { Poppins } from "next/font/google";
import StickyWidgets from "@/components/common/StickyWidgetsLoader";
import { headers } from "next/headers"; // NEW
import { getSchemaForPath } from "@/lib/schema"; // NEW
import SecurityProtection from "@/components/SecurityProtection";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  preload: true,
});

const bodyFont = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  preload: true,
});

const centreHeadingFont = Charmonman({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-centerHeading",
  preload: false
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-poppins",
  preload: false
});

export const metadata: Metadata = {
  title: "MetaApply",
  description: "Study Abroad Platform",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "eb9-rDPekzSfFH16-KXche8XuJLhAF4TNtFZZl01CjY",
    other: {
      "facebook-domain-verification": "2ewjvlj60sahp71zoiqpsqc769maxy",
      "msvalidate.01": "071FA267C9903D0AE72DEEEC5CB3AE53",
    },
  },
};

export const revalidate = 300;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = (await headers()).get("x-pathname") || "/"; // NEW
  const schema = await getSchemaForPath(pathname); // NEW

  const [menusRes, tabsRes, footerRes] = await Promise.all([
    getServices("/menus?sort=Order:asc"),
    getServices(
      "/mega-menu-tabs?pagination[pageSize]=100&populate[sections][populate][items]=*&populate=menu&sort=Order:asc"
    ),
    getServices(
      "/footers?populate[sections][populate]=links&populate[destinations][populate]=items"
    ),
  ]);

  const menus = menusRes?.data?.data;
  const tabs = transformMegaMenu(tabsRes?.data?.data || []);
  const footer: FooterData | null = footerRes?.data?.data?.[0] || null;

  return (

    <html lang="en">
      <head>
        {schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )}

        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="hXHayercyiXMrX0hS009lw"
          async
          strategy="lazyOnload"
        />

        <Script id="clarity-analytics" strategy="lazyOnload">
          {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "xi42hgor88");
        `}
        </Script>

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="lazyOnload">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5C5HKHWV');
          `}
        </Script>
        {/* End Google Tag Manager */}

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="lazyOnload">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1597216617647219');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1597216617647219&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>

      <body
        suppressHydrationWarning
        className={`${headingFont.variable} ${bodyFont.variable} ${centreHeadingFont.variable} ${poppins.variable} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5C5HKHWV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Script id="gtranslate-config" strategy="lazyOnload">
          {`
            window.gtranslateSettings = {
              default_language: "en",
              detect_browser_language: true,
              wrapper_selector: ".gtranslate_wrapper",
              switcher_horizontal_position: "inline",
              switcher_vertical_position: "inline"
            };
          `}
        </Script>

        <Script
          src="https://cdn.gtranslate.net/widgets/latest/float.js"
          strategy="lazyOnload"
        />

        <ThemeRegistry>
          <SecurityProtection />
          <ThemeProviderWrapper>
            <ScrollManager />
            <FormPopupProvider>
              <Header menus={menus} tabs={tabs} />
              <main>{children}</main>
              <Footer footer={footer} />
              <StickyWidgets />
            </FormPopupProvider>
          </ThemeProviderWrapper>
        </ThemeRegistry>
      </body>
    </html>
  );
}
