
import { Outlet } from 'react-router-dom'
import Header from './Header';

const ProtectedLayout = () => {
  return (
    <>
      <div>
        <Header />
      </div>
      <Outlet />
    </>
  );
};

export default ProtectedLayout;
