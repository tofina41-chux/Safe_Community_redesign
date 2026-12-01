import { Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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

// The admin dashboard route is intentionally absent until its phase is approved.
export default function AppRoutes() {
  return (
    <Routes>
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