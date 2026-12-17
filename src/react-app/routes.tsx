import { Route, Routes } from 'react-router';
import Layout from '@/react-app/components/Layout';
import Home from '@/react-app/pages/Home';
import Solutions from '@/react-app/pages/Solutions';
import Projects from '@/react-app/pages/Projects';
import About from '@/react-app/pages/About';
import Recognition from '@/react-app/pages/Recognition';
import Contact from '@/react-app/pages/Contact';
import NotFound from '@/react-app/pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/solucoes" element={<Solutions />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/reconhecimentos" element={<Recognition />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
