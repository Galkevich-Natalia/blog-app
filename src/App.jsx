import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Footer from "./components/general/Footer/Footer";
import Header from "./components/general/Header/Header";
import { ThemeProvider } from "@mui/material";
import { theme } from "./components/general/theme/Theme";
import PostCardPage from "./pages/PostCardPage/PostCardPage";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <ToastContainer position="top-right" autoClose={3000} />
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
    </Provider>
  );
}

export default App;
