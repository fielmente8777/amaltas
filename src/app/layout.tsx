import type { Metadata } from "next";
import { Rozha_One, Mukta, Kalam } from "next/font/google";
import "./globals.css";
import "./style.scss";
import Script from "next/script";
import { WebProvider } from "../context-api/WebContext";
import PopUpForm from "../components/pop-up/PopUpForm";
import ImagePopup from "../components/pop-up/ImagePopup";
import { contact } from "../utils/constent";
import Call from "../components/ContactButton/Call";
import Whatsapp from "../components/ContactButton/WhatsApp";

const rozha = Rozha_One({
  variable: "--font-rozha",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const kalam = Kalam({
  variable: "--font-kalam",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amaltas Villa by Jungle Diaries | Jim Corbett",
  description:
    "Leave the city behind. Let the forest set the pace. A boutique luxury villa on Dhela Road, Jim Corbett.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${mukta.variable} ${kalam.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-EDV333KPWB"
        ></script>
        <Script id="google-analytics" strategy="afterInteractive">
          {` window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-EDV333KPWB');`}
        </Script>

        {/* Google Tag Manager */}
        <Script
          id="GTM"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P45R5SQ3')`,
          }}
        />
      </head>

      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P45R5SQ3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <WebProvider>
          {children}
          <PopUpForm />
          <ImagePopup />

          <Whatsapp whatsAppNumber={contact.phone} />
          <Call callNumber={contact.phone} />
        </WebProvider>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn7gyriic");`}
        </Script>
      </body>

      <Script id="chatbot-config" strategy="afterInteractive">
        {`
    window.eazbotConfig = {
       ndid: "e7412596-2721-426a-89d5-5fb91117b507",
       hid: "40177727",
    };
  `}
      </Script>
      <Script
        src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
