import { Routes, Route } from "react-router-dom";
import AufgabenPage from "./pages/AufgabenPage";
import AufgabeDetailPage from "./pages/AufgabeDetailPage";
import QuizPage from "./pages/QuizPage";

// deutsch.mkanaan.de/learn — the DfA learning platform from the portfolio (served under basename /learn)
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AufgabenPage />} />
      <Route path="/:number" element={<AufgabeDetailPage />} />
      <Route path="/:number/:levelId" element={<QuizPage />} />
      <Route path="/Test/:levelId" element={<QuizPage />} />
    </Routes>
  );
}
