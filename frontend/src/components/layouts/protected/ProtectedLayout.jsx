import { Outlet } from "react-router-dom";
import Header from "./Header";

const ProtectedLayout = () => {
  return (
    <div className="min-h-screen bg-rent-surface">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedLayout;