import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import ProfileSetup from "./Pages/ProfileSetup";

function App() {
  return (
    <Router>
      <Routes>
        
          <Route path="/" element={<Home/>} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route path="/profile-setup" element={<ProfileSetup/>}/>

      </Routes>
    </Router>
  );
}

export default App;
