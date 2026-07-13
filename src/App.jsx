import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home.jsx";
import AssignmentOverview from "./pages/AssignmentOverview.jsx";
import QuestionDetail from "./pages/QuestionDetail.jsx";
import SubQuestionDetail from "./pages/SubQuestionDetail.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assignment/:assignmentId" element={<AssignmentOverview />} />
        <Route
          path="/assignment/:assignmentId/question/:questionId"
          element={<QuestionDetail />}
        />
        <Route
          path="/assignment/:assignmentId/question/:questionId/sub/:subId"
          element={<SubQuestionDetail />}
        />
      </Routes>
    </Router>
  );
}