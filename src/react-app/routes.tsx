import { Route, Routes } from 'react-router';
import Layout from '@/react-app/components/Layout';
import Home from '@/react-app/pages/Home';
import Projects from '@/react-app/pages/Projects';
import ProjectDetail from '@/react-app/pages/ProjectDetail';
import Services from '@/react-app/pages/Services';
import About from '@/react-app/pages/About';
import Contact from '@/react-app/pages/Contact';
import NotFound from '@/react-app/pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/projetos/:slug" element={<ProjectDetail />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
