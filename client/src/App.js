import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import Feedback from './components/Feedback';
import SearchProduct from './components/SearchProduct';
import ResponsiveAppBar from './components/ResponsiveAppBar';
import Gallery from './components/Gallery';
function App() {
  return (
    <div className="App">
      <h1>WELCOME TO MYSTORE</h1>
      <ResponsiveAppBar/> 
      <Gallery/>
<Feedback/>

<SearchProduct/>
      <Home/>
      <Login/>
      <Register/>
      <Profile/>
    </div>
  );
}

export default App;
