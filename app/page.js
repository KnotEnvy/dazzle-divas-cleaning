// app/page.js

// Golden Hour or Full Flight, chosen at build time (see site.version.js).
import Home from '#version/Home';

// Rebuild once a day so year-relative copy ("last year") stays correct
// without a redeploy, and without a client/server hydration mismatch.
export const revalidate = 86400;

// Same canonical as the root layout, plus the Markdown version for agents.
export const metadata = {
  alternates: { canonical: '/', types: { 'text/markdown': '/index.md' } },
};

export default function Page() {
  const lastYear = new Date().getFullYear() - 1;
  return <Home lastYear={lastYear} />;
}
