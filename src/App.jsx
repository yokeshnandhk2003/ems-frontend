import "./App.css";
import Employee from "./components/Employee";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ListEmployeeComponent from "./components/ListEmployeeComponents";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          {/* // http://localhost:3000 */}
          <Route path="/" element={<ListEmployeeComponent />}></Route>

          {/* // http://localhost:3000/employees */}
          <Route path="/employees" element={<ListEmployeeComponent/>}></Route>
          
          {/* //http://localhost:300/add-employee */}
          <Route path='/add-employee' element={<Employee/>}></Route>

          <Route path='/update-Employee/:id' element={<Employee/>}></Route>

        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
