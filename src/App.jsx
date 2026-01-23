import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Footer from "./components/general/Footer/Footer";
import Header from "./components/general/Header/Header";
import { ThemeProvider } from "@mui/material";
import { theme } from "./components/general/theme/Theme";
import PostCardPage from "./pages/PostCardPage/PostCardPage";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <div className="app">
          <Header title="Logo" />
          <div className="page">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/posts/:id" element={<PostCardPage />} />
            </Routes>
          </div>

          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
