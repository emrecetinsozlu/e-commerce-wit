import { Switch, Route } from "react-router-dom";
import Home from './pages/Home.jsx';
//import './App.css'
import PageContent from "./layout/PageContent.jsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
 
  return (
    <>
   
    <PageContent />
     
    <ToastContainer />
    </>

  )
}

export default App
