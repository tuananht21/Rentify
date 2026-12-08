import { Layout, Button, Space, Avatar, Typography } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  HomeOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useInfo } from "../../../hooks/useInfo";

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const Header = ({ collapsed, onToggle }) => {
  const { info } = useInfo();

  return (
    <AntHeader
      style={{
        background: "#ffffff",
        padding: "0 24px",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <Space>
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggle}
          aria-label="Thu gọn hoặc mở rộng menu"
        />
        <Text strong className="hidden sm:inline" style={{ color: "#172b4d" }}>
          Quản trị hệ thống
        </Text>
      </Space>

      <Space size="middle">
        <Link to="/">
          <Button type="text" icon={<HomeOutlined />}>
            Trang chủ
          </Button>
        </Link>
        <Space>
          <Avatar
            size="small"
            icon={<UserOutlined />}
            src={info?.avatar}
            style={{ backgroundColor: "#0045a8" }}
          />
          <Text className="hidden sm:inline" style={{ color: "#172b4d" }}>
            {info?.userName || "Admin"}
          </Text>
        </Space>
        <Link to="/logout">
          <Button icon={<LogoutOutlined />}>Đăng xuất</Button>
        </Link>
      </Space>
    </AntHeader>
  );
};

export default Header;
