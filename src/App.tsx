import { lazy, Suspense } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";

// Lazy load heavy components
const Skills = lazy(() => import("./components/Skills/Skills"));
const GitHubStats = lazy(() => import("./components/GitHubStats/GitHubStats"));
const LifeGraph = lazy(() => import("./components/LifeGraph/LifeGraph"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const Footer = lazy(() => import("./components/Footer/Footer"));

// Loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-12">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-zinc-100"></div>
  </div>
);

function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 transition-colors">
        <Helmet>
          <html lang="en" />
          <title>Ahmed Khaled - Frontend Developer Portfolio</title>
          <meta name="description" content="Frontend developer portfolio showcasing modern web applications built with React, TypeScript, and Tailwind CSS." />
          <meta name="keywords" content="frontend developer, web development, React, TypeScript, portfolio, Ahmed Khaled" />
          <meta property="og:title" content="Ahmed Khaled - Frontend Developer" />
          <meta property="og:description" content="Professional portfolio showcasing modern web applications." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://ahmed-khaled-portfolio-orcin.vercel.app/" />
          <meta property="og:image" content="https://ahmed-khaled-portfolio-orcin.vercel.app/og.png" />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-zinc-900 dark:focus:bg-zinc-100 focus:text-white dark:focus:text-zinc-900 focus:rounded-lg focus:text-sm focus:font-medium focus:outline-none"
        >
          Skip to content
        </a>

        <Header />
        <main id="main-content">
          <Hero />
          <Suspense fallback={<LoadingSpinner />}>
            <Skills />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <LifeGraph />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Projects />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <GitHubStats />
          </Suspense>
          <Suspense fallback={<LoadingSpinner />}>
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={<LoadingSpinner />}>
          <Footer />
        </Suspense>
      </div>
    </HelmetProvider>
  );
}

export default App;
