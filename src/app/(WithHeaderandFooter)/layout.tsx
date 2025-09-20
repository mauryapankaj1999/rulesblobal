import Footer from "@/layout/Footer";
import Header from "@/layout/Header";
import { Provider } from "@/provider/provider";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <>
      <Provider>
        <Header />
        {children}
        <Footer />
      </Provider>
    </>
  );
}
