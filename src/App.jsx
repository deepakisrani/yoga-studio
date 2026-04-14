import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./components/layout/PageLayout";
import HomePage from "./pages/HomePage";
import ClassesPage from "./pages/ClassesPage";
import ClassDetailPage from "./pages/ClassDetailPage";

function Placeholder({ name }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-serif text-3xl text-sage-900">{name}</h1>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/classes/:slug" element={<ClassDetailPage />} />
          <Route path="/about" element={<Placeholder name="About" />} />
          <Route path="/instructors" element={<Placeholder name="Instructors" />} />
          <Route path="/faq" element={<Placeholder name="FAQ" />} />
          <Route path="/contact" element={<Placeholder name="Contact" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
