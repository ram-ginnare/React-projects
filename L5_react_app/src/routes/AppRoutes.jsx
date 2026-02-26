
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate
} from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from '../pages/home/Home';
import AboutUs from '../pages/aboutUs/AboutUs';
import PageNotFound from '../pages/pageNotFound/PageNotFound';
import Header from '../components/header/Header';
import PrivateRoute from './PrivateRoute';
import Dashboard from '../pages/dashboard/Dashboard';
import Login from '../pages/login/login';

const AppRoutes = () => {
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);
  const navigate = useNavigate(); // 1. Initialize navigate
  // Define a callback function that updates the parent's state
  const handleChildData = (dataFromChild) => {
    setIsUserAuthenticated(dataFromChild);
    console.log(isUserAuthenticated, dataFromChild)
  };

  useEffect(() => {
      // This code runs only AFTER isUserAuthenticated actually changes
      console.log("State is now officially:", isUserAuthenticated);
      if (isUserAuthenticated) {
        navigate('/dashboard');
      } else {
        navigate('/login');
      }
    }, [isUserAuthenticated]);
  // trying to simulate the behavior
  // const isUserAuthenticated = false;
  return (
    <>
      {/* <Router> */}
        <Header />
        <Routes>
          {/* Public route */}
          <Route path='/' element={<Home />}></Route>
          <Route path='/about-us' element={<AboutUs />}></Route>
          {/* 404 page */}
          <Route path='*' element={<PageNotFound />}></Route>
          {/* Private Route */}
          <Route path='/dashboard' element={<PrivateRoute element={<Dashboard />} isUserAuthenticated={isUserAuthenticated} />}></Route>
          <Route path='/login' element={<Login onUpdateMessage={handleChildData} />}></Route>
        </Routes>
      {/* </Router> */}
    </>
  )
};

export default AppRoutes;