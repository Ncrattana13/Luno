import Home from './pages/Home/Home'
import './App.css'
import logo from './img/luno-letter-logo-.png';
import { BrowserRouter as Router, Route, Switch, Link, Redirect } from 'react-router-dom';
import Timer from "./pages/Timer/Timer";
import AboutMe from "./pages/AboutMe/AboutMe";
import BragBoard from "./pages/BragBoard/BragBoard";
import CalTracker from "./pages/CalTracker/CalTracker";
import WatchList from "./pages/WatchList/WatchList";
import MealIdea from "./pages/FoodIdea/MealIdea";
import LeftNav from "./components/LeftNav";
import TopNav from "./components/TopNav";
import './modern.css';

function App() {
    
  return ( 

    <Router> 
      <header className="header">
        <Link to="/" className="header-logo" aria-label="LuNo home">
          <img src={logo} alt="LuNo" />
        </Link>
        <TopNav />
        <div className="header-search">
          <input placeholder="Search" aria-label="Search" />
        </div>
      </header>
      
      <div className="container">
        <LeftNav />
        <Switch>
          <Route exact path="/">
            <Home />
          </Route>
          <Route path="/timer">
            <Timer />
          </Route>
          <Redirect from="/test-timer" to="/timer" />
          <Route path="/about-me">
            <AboutMe />
          </Route>
          <Route path="/brag-board">
            <BragBoard />
          </Route>
          <Route path="/cal-tracker">
            <CalTracker />
          </Route>
          <Route path="/watch-list">
            <WatchList />
          </Route>
          <Route path="/meal-idea">
            <MealIdea />
          </Route>
        </Switch>
      </div>
      

    </Router>
  );
}

export default App