import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  AppstoreOutlined,
  HomeOutlined,
  FlagOutlined,
} from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../common/Logo";

const { Sider } = Layout;

const Sidebar = ({ collapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      key: "/admin/dashboard",
      icon: <DashboardOutlined />,
      label: "Tổng quan",
    },
    {
      key: "/admin/users",
      icon: <UserOutlined />,
      label: "Người dùng",
    },
    {
      key: "/admin/categories",
      icon: <AppstoreOutlined />,
      label: "Danh mục",
    },
    {
      key: "/admin/rooms",
      icon: <HomeOutlined />,
      label: "Phòng trọ",
    },
    {
      key: "/admin/reports",
      icon: <FlagOutlined />,
      label: "Báo cáo vi phạm",
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={240}
      theme="light"
      style={{
        background: "#ffffff",
        borderRight: "1px solid #e2e8f0",
      }}
    >
      <div className="flex h-16 items-center justify-center border-b border-rent-border px-4">
        <Link to="/admin/dashboard" className="flex items-center gap-2 overflow-hidden">
          <Logo />
          {!collapsed && (
            <div className="flex flex-col justify-center">
              <span className="text-lg font-extrabold leading-tight tracking-tight text-rent-primary">
                RentHouse
              </span>
              <span className="text-[10px] font-medium leading-tight text-rent-text-secondary">
                Admin Panel
              </span>
            </div>
          )}
        </Link>
      </div>

      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ borderInlineEnd: 0, paddingTop: 8 }}
      />
    </Sider>
  );
};

export default Sidebar;
