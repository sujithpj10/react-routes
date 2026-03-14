import Heading from "./Components/Header/Heading";
import Routings from "./Routing";
import './App.css';
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <>
        <BrowserRouter>
          <Heading />
          <Routings />
        </BrowserRouter>
    </>
  );
}

export default App;
