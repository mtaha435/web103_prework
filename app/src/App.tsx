import { Route, Routes } from "react-router-dom";
import ShowCreators from "./pages/ShowCreators";
import AddCreator from "./pages/AddCreator";
import ViewCreator from "./pages/ViewCreator";
import EditCreator from "./pages/EditCreator";
import NavBar from "./components/navbar";

function App() {
  return (
    <div>
      <NavBar />
      <div className="App">
        <Routes>
          <Route path="/addcreator" element={<AddCreator />} />
          <Route path="/creators/:id/edit" element={<EditCreator />} />
          <Route path="/creators/:id" element={<ViewCreator />} />
          <Route path="/" element={<ShowCreators />} />
        </Routes>
      </div>
    </div>
  );
}
export default App;