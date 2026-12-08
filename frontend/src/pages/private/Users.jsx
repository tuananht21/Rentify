import { Button, Card, Input, Space, Table, Tag, Typography } from "antd";
import { FilterOutlined, SearchOutlined } from "@ant-design/icons";

const { Title } = Typography;

const columns = [
  {
    title: "Tên người dùng",
    dataIndex: "userName",
    key: "userName",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Vai trò",
    dataIndex: "role",
    key: "role",
    render: (role) => <Tag color="blue">{role}</Tag>,
  },
  {
    title: "Trạng thái",
    dataIndex: "isActive",
    key: "isActive",
    render: (isActive) => (
      <Tag color={isActive ? "green" : "red"}>
        {isActive ? "Hoạt động" : "Đã khóa"}
      </Tag>
    ),
  },
];

const Users = () => {
  return (
    <Card
      style={{
        borderRadius: 16,
        border: "1px solid #e2e8f0",
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
      }}
      styles={{ body: { padding: 24 } }}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Title level={4} style={{ margin: 0 }}>
          Quản lý người dùng
        </Title>

        <Space>
          <Input
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Tìm theo tên hoặc email..."
            allowClear
            style={{ width: 260 }}
          />
          <Button type="primary" icon={<FilterOutlined />}>
            Lọc
          </Button>
        </Space>
      </div>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={[]}
        locale={{ emptyText: "Chưa có dữ liệu người dùng" }}
      />
    </Card>
  );
};

export default Users;