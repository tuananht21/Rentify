import { Card, Input, Space, Table, Tag, Typography } from "antd";

const { Title, Paragraph } = Typography;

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

const UsersAdmin = () => {
  return (
    <section>
      <div className="mb-6">
        <Title level={3} style={{ marginBottom: 4 }}>
          Quản lý người dùng
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Xem danh sách tài khoản người thuê, chủ trọ và phân quyền hệ thống.
        </Paragraph>
      </div>

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Input.Search
            placeholder="Tìm theo tên hoặc email..."
            allowClear
            style={{ maxWidth: 320 }}
          />
          <Table
            rowKey="_id"
            columns={columns}
            dataSource={[]}
            locale={{ emptyText: "Chưa có dữ liệu người dùng" }}
          />
        </Space>
      </Card>
    </section>
  );
};

export default UsersAdmin;
