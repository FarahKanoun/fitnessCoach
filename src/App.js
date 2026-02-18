import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Exercises from "./pages/Exercises";
import BMI from "./pages/BMI";
import Planner from "./pages/Planner";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" && <Home />}
      {page === "exercises" && <Exercises />}
      {page === "bmi" && <BMI />}
      {page === "planner" && <Planner />}
    </>
  );
}

export default App;
