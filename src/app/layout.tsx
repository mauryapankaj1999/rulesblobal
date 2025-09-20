import { Metadata } from "next";
import { Big_Shoulders_Display, Poppins } from "next/font/google";
import "./globals.css";
import "../assets/scss/main.scss";
import { Toaster } from "react-hot-toast";
import Provider from "./Provider";

const shoulder_display = Big_Shoulders_Display({
  variable: "--font-shoulder_display",
  subsets: ["latin"],
});
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Rules Sport Tech Private Limited",
  description:
    "Rules Sport Tech Private Limited (also known as Rules Global) is a sports-technology and event management company based in Gurugram, Haryana, India. Incorporated on 13 September 2023, the firm is directed by Dhiraj Malhotra, Priyanka Kaul, and Saurav Banerjee.",
  openGraph: {
    title: "Rules Sport Tech Private Limited",
    siteName: "Rules Global",
    url: "https://rulesglobal.com",
    description:
      "Rules Sport Tech Private Limited (also known as Rules Global) is a sports-technology and event management company based in Gurugram, Haryana, India.",
    type: "website",
    images: [
      {
        // ✅ use absolute URL, not `/public/...`
        url: "https://rulesglobal.com/images/gallery9.jpg",
        width: 400,
        height: 400,
        alt: "Rules Global Preview",
      },
    ],
    locale: "en_US",
  },
  twitter: {

    card: "summary_large_image",
    title: "Rules Sport Tech Private Limited",
    description:
      "Rules Sport Tech Private Limited (also known as Rules Global) is a sports-technology and event management company based in Gurugram, Haryana, India.",
    images: ["https://rulesglobal.com/images/gallery9.jpg"],
  
  },
};

export default function RootLayout({children,}: Readonly<{  children: React.ReactNode;}>) {

  return (
    <html lang="en">
      <body
        className={`${shoulder_display.variable} antialiased ${poppins.variable}`}
      >
        <Provider>
          <Toaster />
          
          {children}

        </Provider>
      </body>
    </html>
  );
}
