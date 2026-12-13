import { Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProgrammesAdmin from '../admin/pages/ProgrammesAdmin.jsx';
import Layout from '../components/layout/Layout.jsx';
import Home from '../pages/Home/Home.jsx';
import About from '../pages/About/About.jsx';
import Programmes from '../pages/Programmes/Programmes.jsx';
import Impact from '../pages/Impact/Impact.jsx';
import Gallery from '../pages/Gallery/Gallery.jsx';
import News from '../pages/News/News.jsx';
import GetInvolved from '../pages/GetInvolved/GetInvolved.jsx';
import Donate from '../pages/Donate/Donate.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import AdminLayout from '../admin/layouts/AdminLayout.jsx';
import Dashboard from '../admin/pages/Dashboard.jsx';
import NewsAdmin from '../admin/pages/News.jsx';
import MediaLibrary from '../admin/pages/MediaLibrary.jsx';
import GalleryAdmin from '../admin/pages/GalleryAdmin.jsx';
import ImpactAdmin from '../admin/pages/ImpactAdmin.jsx';
import EventsAdmin from '../admin/pages/EventsAdmin.jsx';
import PeopleAdmin from '../admin/pages/PeopleAdmin.jsx';
import ReportsAdmin from '../admin/pages/ReportsAdmin.jsx';
import DonationsAdmin from '../admin/pages/DonationsAdmin.jsx';
import TranslationsAdmin from '../admin/pages/TranslationsAdmin.jsx';
import WebsiteSettingsAdmin from '../admin/pages/WebsiteSettingsAdmin.jsx';
import AdminLogin from '../pages/AdminLogin.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import ForgotPassword from '../pages/ForgotPassword.jsx';
import ResetPassword from '../pages/ResetPassword.jsx';
import NewsEditor from '../admin/pages/NewsEditor.jsx';



function NotFound() {
  const { t } = useTranslation();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-primary-700">{t('notFound.title')}</h1>
      <p className="mt-3 text-slate-700">{t('notFound.body')}</p>
      <Link to="/" className="mt-6 inline-block font-semibold text-brand-primary-700 underline">
        {t('notFound.back')}
      </Link>
    </section>
  );
}



export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/forgot-password" element={<ForgotPassword />} />
<Route path="/admin/reset-password" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="news" element={<NewsAdmin />} />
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
          <Route path="news/new" element={<NewsEditor />} />
<Route path="news/:id/edit" element={<NewsEditor />} />
        </Route>
      </Route>

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/news" element={<News />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
