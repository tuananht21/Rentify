import { Layout, Avatar, Dropdown, Space } from "antd";
import {
  DownOutlined,
  HomeOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useInfo } from "../../../hooks/useInfo";

const { Header: AntHeader } = Layout;

const Header = () => {
  const { info } = useInfo();
  const navigate = useNavigate();

  const initial = info?.userName?.trim()?.charAt(0)?.toUpperCase() || "A";

  const dropdownItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Về trang chủ",
    },
    {
      type: "divider",
    },
    {
      key: "/logout",
      icon: <LogoutOutlined />,
      label: "Đăng xuất",
      danger: true,
    },
  ];

  return (
    <AntHeader
      style={{
        background: "#ffffff",
        padding: "0 24px",
        height: 64,
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <Link to="/admin/dashboard" className="shrink-0">
        <span className="text-xl font-extrabold tracking-tight text-rent-primary">
          RENT HOUSE
        </span>
      </Link>

      <Dropdown
        menu={{
          items: dropdownItems,
          onClick: ({ key }) => navigate(key),
        }}
        trigger={["click"]}
        placement="bottomRight"
      >
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0"
        >
          <Space size={6}>
            <Avatar
              size={34}
              src={info?.avatar}
              style={{
                backgroundColor: "#0045a8",
                color: "#ffffff",
                fontWeight: 600,
              }}
            >
              {initial}
            </Avatar>
            <DownOutlined style={{ fontSize: 11, color: "#64748b" }} />
          </Space>
        </button>
      </Dropdown>
    </AntHeader>
  );
};

export default Header;
