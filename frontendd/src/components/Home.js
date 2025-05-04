import React from 'react';
import ResponderDashboard from '../pages/ResponderDashboard';
import UserDashboard from '../pages/UserDashboard';

function Home() {
  // const user = useSelector((state) => state.authState.user);
  
  return (
    <div className="container mt-4">
      <UserDashboard/>
     
    </div>
  );
}

export default Home;
