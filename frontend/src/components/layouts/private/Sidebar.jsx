import { Layout, Menu, Button } from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  AppstoreOutlined,
  HomeOutlined,
  FlagOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";

const { Sider } = Layout;

const Sidebar = ({ collapsed, onToggle }) => {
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
      collapsedWidth={76}
      theme="light"
      style={{
        background: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        position: "relative",
      }}
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        {!collapsed && (
          <span className="text-lg font-bold text-rent-text">Dashboard</span>
        )}
        <Button
          size="small"
          shape="circle"
          icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
          onClick={onToggle}
          aria-label="Thu gọn hoặc mở rộng menu"
          style={{
            borderColor: "#e2e8f0",
            color: "#64748b",
            marginLeft: collapsed ? "auto" : undefined,
            marginRight: collapsed ? "auto" : undefined,
          }}
        />
      </div>

      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ borderInlineEnd: 0, paddingTop: 4 }}
      />
    </Sider>
  );
};

export default Sidebar;
