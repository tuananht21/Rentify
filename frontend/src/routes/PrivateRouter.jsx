import { Outlet } from "react-router-dom";
import { useInfo } from "../hooks/useInfo";
import { useEffect } from "react";

const PrivateRouter = () => {
  const { info } = useInfo();

  useEffect(() => {
    if (Object.keys(info).length === 0 || info?.role !== "admin") {
      window.location.href = "/forbidden";
    }
  }, [info]);

  if (Object.keys(info).length === 0 || info?.role !== "admin") {
    return null;
  }

  return <Outlet />;
};

export default PrivateRouter