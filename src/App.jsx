import { Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Brands from './pages/Brands.jsx';
import Blog from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import LocalGarage from './pages/LocalGarage.jsx';
import TextPage from './pages/TextPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import BrandPage from './pages/BrandPage.jsx';
import ModelPage from './pages/ModelPage.jsx';
import BrandServicePage from './pages/BrandServicePage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import NotFound from './pages/NotFound.jsx';
import { serviceBySlug } from './data/services.js';
import { brandBySlug } from './data/brands.js';
import { postBySlug } from './data/posts.js';
import { textPages } from './data/textPages.js';

// Each function looks up the data for an address and hands it to one shared screen.
function ServiceRoute() {
  const service = serviceBySlug[useParams().service];
  return service ? <ServicePage key={service.path} service={service} /> : <NotFound />;
}
function BrandRoute() {
  const brand = brandBySlug[useParams().brand];
  return brand ? <BrandPage key={brand.path} brand={brand} /> : <NotFound />;
}
function BrandChildRoute() {
  const { brand: brandSlug, child } = useParams();
  const brand = brandBySlug[brandSlug];
  const model = brand?.models.find((m) => m.slug === child);
  if (model) return <ModelPage key={model.path} brand={brand} model={model} />;
  const service = brand?.services.find((s) => s.slug === child);
  if (service) return <BrandServicePage key={service.path} brand={brand} item={service} />;
  return <NotFound />;
}
function ArticleRoute() {
  const post = postBySlug[useParams().post];
  return post ? <ArticlePage key={post.path} post={post} /> : <NotFound />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:service" element={<ServiceRoute />} />
        <Route path="brands" element={<Brands />} />
        <Route path="brands/:brand" element={<BrandRoute />} />
        <Route path="brands/:brand/:child" element={<BrandChildRoute />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:post" element={<ArticleRoute />} />
        <Route path="contact" element={<Contact />} />
        <Route path="car-garage-al-quoz" element={<LocalGarage />} />
        {textPages.map((p) => <Route key={p.slug} path={p.slug} element={<TextPage key={p.slug} page={p} />} />)}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
