import './App.css';
import Home from './components/Home';
import Footer from './components/layouts/Footer';
import Header from './components/layouts/Header';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import ProductDetail from './components/product/ProductDetail';
// import ProductSearch from './components/product/ProductSearch';
import Login from './components/user/Login';
import Register from './components/user/Register';
import { useEffect, useState } from 'react';
import store from './store';
import { loadUser } from './actions/userActions';
import Profile from './components/user/Profile';
import ProtectedRoute from './components/route/ProtectedRoute';
import UpdateProfile from './components/user/UpdateProfile';
import UpdatePassword from './components/user/UpdatePassword';
import ForgotPassword from './components/user/ForgotPassword';
import ResetPassword from './components/user/ResetPassword';
import UserDashboard from './pages/UserDashboard';

import axios from 'axios';
import ResponderDashboard from './pages/ResponderDashboard';


function App() {
  useEffect(() => {
    store.dispatch(loadUser())
    // async function getStripeApiKey(){
    //   const {data} = await axios.get('/api/v1/stripeapi')
    //   setStripeApiKey(data.stripeApiKey)
    // }
    // getStripeApiKey()
  },[])
  const responderId = '68ff1552afa539c4943c8062';
  return (
    <Router>
      <div className="App">
         
           <ToastContainer />
        <HelmetProvider>
            <Header/>
                <div className='container container-fluid'>
                  <ToastContainer theme='dark' />
                  <Routes>
                      <Route path='/' element={<UserDashboard/>} />
                     
                      <Route path='/login' element={<Login/>} />
                      <Route path='/register' element={<Register/>} />
                      <Route path='/myprofile' element={<ProtectedRoute><Profile/></ProtectedRoute> } />
                      <Route path='/myprofile/update' element={<ProtectedRoute><UpdateProfile/></ProtectedRoute> } />
                      <Route path='/myprofile/update/password' element={<ProtectedRoute><UpdatePassword/></ProtectedRoute> } />
                      <Route path='/password/forgot' element={<ForgotPassword/> } />
                      <Route path='/password/reset/:token' element={<ResetPassword/> } />

                      <Route path='/responderdashboard' element={<ResponderDashboard responderId={responderId} /> } />
                      
                    
                     
                  </Routes>
                </div>
             
            <Footer/>
        </HelmetProvider>
      </div>
    </Router>
  );
}

export default App;
