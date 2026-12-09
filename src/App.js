import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PremiumTodos } from "./components/PremiumTodos";

function App() {
  return (
    <Router basename="/todo">
      <Routes>
        <Route path="/" element={<PremiumTodos />} />
      </Routes>
    </Router>
  );
}

export default App;
