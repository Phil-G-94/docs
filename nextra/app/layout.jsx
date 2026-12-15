import { Footer, Layout, Navbar } from "nextra-theme-docs";
import { Banner, Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import "nextra-theme-docs/style.css";

export const metadata = {
  // Define metadata here
  // Metadata API, see: https://nextjs.org/docs/app/building-your-application/optimizing/metadata
};

const banner = <Banner storageKey="some-storage-key"> Version 3.0 </Banner>; // wtf is storageKey here?
const navbar = <Navbar logo={<b>Demo</b>} />;
const footer = <Footer> {new Date().getFullYear()} © Acme Demo, Inc. </Footer>;

export default async function RootLayout({ children }) {
  return (
    <html
      lang="en" // good for SEO
      dir="ltr" // required
      suppressHydrationWarning
    >
      <Head
      // additional options
      >
        {/** pass any additional tags as 'children' */}
      </Head>
      <body>
        <Layout
          banner={banner}
          navbar={navbar}
          footer={footer}
          pageMap={await getPageMap()}
          // docsRepositoryBase="..."
          darkMode={true}
          // feedback={} enable for feedback
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
