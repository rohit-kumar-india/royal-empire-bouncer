import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { MainLayout } from './layouts/MainLayout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const WhyChooseUsPage = lazy(() => import('./pages/WhyChooseUsPage'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const NotFound = lazy(() => import('./pages/NotFound'));

const page = (el: React.ReactNode) => <Suspense fallback={<PageFallback />}>{el}</Suspense>;

function PageFallback() {
  return <div className="min-h-[100svh]" aria-busy="true" aria-label="Loading page" />;
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: page(<About />) },
      { path: '/services', element: page(<Services />) },
      { path: '/services/:slug', element: page(<ServiceDetail />) },
      { path: '/why-choose-us', element: page(<WhyChooseUsPage />) },
      { path: '/gallery', element: page(<Gallery />) },
      { path: '/contact', element: page(<Contact />) },
      { path: '/privacy-policy', element: page(<PrivacyPolicy />) },
      { path: '/terms-and-conditions', element: page(<TermsAndConditions />) },
      { path: '*', element: page(<NotFound />) },
    ],
  },
]);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
