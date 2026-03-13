import React from 'react';
import HeaderBar from './components/HeaderBar';    
import ProfileCard from './components/ProfileCard';
import './App.css';
const customer = {
  name: 'Sanskriti Gupta',
  email: 'sanskriti@gmail.com',
  location: 'India, In',
  membership: 'Diamond',
};

function App() {
  return (
    <div className="app">
      <HeaderBar name={customer.name} membership={customer.membership} />

      <div className="main-layout">
        
        <ProfileCard
          name={customer.name}
          email={customer.email}
          location={customer.location}
          membership={customer.membership}
        />

        
      </div>
    </div>
  );
}

export default App;