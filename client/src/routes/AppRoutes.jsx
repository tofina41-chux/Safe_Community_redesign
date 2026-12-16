
import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Layout from '../components/layout/Layout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

// Public pages
const Home = lazy(() => import('../pages/Home/Home.jsx'));
const About = lazy(() => import('../pages/About/About.jsx'));
const Programmes = lazy(() => import('../pages/Programmes/Programmes.jsx'));
const Impact = lazy(() => import('../pages/Impact/Impact.jsx'));
const Gallery = lazy(() => import('../pages/Gallery/Gallery.jsx'));
const News = lazy(() => import('../pages/News/News.jsx'));
const GetInvolved = lazy(() => import('../pages/GetInvolved/GetInvolved.jsx'));
const Donate = lazy(() => import('../pages/Donate/Donate.jsx'));
const Contact = lazy(() => import('../pages/Contact/Contact.jsx'));
const NewsArticle = lazy(() => import('../pages/News/NewsArticle.jsx'));

// Authentication pages
const AdminLogin = lazy(() => import('../pages/AdminLogin.jsx'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('../pages/ResetPassword.jsx'));

// Admin layout and pages
const AdminLayout = lazy(() => import('../admin/layouts/AdminLayout.jsx'));
const Dashboard = lazy(() => import('../admin/pages/Dashboard.jsx'));
const NewsAdmin = lazy(() => import('../admin/pages/News.jsx'));
const NewsEditor = lazy(() => import('../admin/pages/NewsEditor.jsx'));
const MediaLibrary = lazy(() => import('../admin/pages/MediaLibrary.jsx'));
const GalleryAdmin = lazy(() => import('../admin/pages/GalleryAdmin.jsx'));
const ProgrammesAdmin = lazy(() => import('../admin/pages/ProgrammesAdmin.jsx'));
const ImpactAdmin = lazy(() => import('../admin/pages/ImpactAdmin.jsx'));
const EventsAdmin = lazy(() => import('../admin/pages/EventsAdmin.jsx'));
const PeopleAdmin = lazy(() => import('../admin/pages/PeopleAdmin.jsx'));
const ReportsAdmin = lazy(() => import('../admin/pages/ReportsAdmin.jsx'));
const DonationsAdmin = lazy(() => import('../admin/pages/DonationsAdmin.jsx'));
const TranslationsAdmin = lazy(() => import('../admin/pages/TranslationsAdmin.jsx'));
const WebsiteSettingsAdmin = lazy(() => import('../admin/pages/WebsiteSettingsAdmin.jsx'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-100 border-t-sky-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading page...
        </p>
      </div>
    </div>
  );
}

function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-primary-700">
        {t('notFound.title')}
      </h1>

      <p className="mt-3 text-slate-700">
        {t('notFound.body')}
      </p>

      <Link
        to="/"
        className="mt-6 inline-block font-semibold text-brand-primary-700 underline"
      >
        {t('notFound.back')}
      </Link>
    </section>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Authentication */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin/reset-password" element={<ResetPassword />} />

        {/* Protected admin routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="news" element={<NewsAdmin />} />
            <Route path="news/new" element={<NewsEditor />} />
            <Route path="news/:id/edit" element={<NewsEditor />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="programmes" element={<ProgrammesAdmin />} />
            <Route path="impact" element={<ImpactAdmin />} />
            <Route path="events" element={<EventsAdmin />} />
            <Route path="people" element={<PeopleAdmin />} />
            <Route path="reports" element={<ReportsAdmin />} />
            <Route path="donations" element={<DonationsAdmin />} />
            <Route path="translations" element={<TranslationsAdmin />} />
            <Route path="settings" element={<WebsiteSettingsAdmin />} />
          </Route>
        </Route>

        {/* Public website */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<NewsArticle />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
