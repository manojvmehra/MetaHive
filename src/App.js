import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Login from './login';
import PropertyList from './PropertyList';
import PropertyDetails from './PropertyDetails';
import AddProperty from './AddProperty';
import {Web3Provider} from "./context/Web3Context";
import BuilderRegistration from './BuilderRegistration';
import BuyerRegistration from './BuyerRegistration';
import { AuthProvider } from './context/AuthContext';
import Settings from './Settings';
import ListedProperties from './ListedProperties';
import MyPurchases from './MyPurchases';

function App() {
  return (
    <AuthProvider>
      <Web3Provider>
        <Router>
          <div className="App">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/properties" element={<PropertyList />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/add-property" element={<AddProperty />} />
              <Route path="/register/builder" element={<BuilderRegistration />} />
              <Route path="/register/buyer" element={<BuyerRegistration />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/listed-properties" element={<ListedProperties />} />
              <Route path="/my-purchases" element={<MyPurchases />} />
            </Routes>
          </div>
        </Router>
      </Web3Provider>
    </AuthProvider>
  );
}

export default App;
