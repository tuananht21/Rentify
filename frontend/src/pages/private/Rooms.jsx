import { Button, Card, Input, Space, Table, Tag, Typography } from "antd";
import { FilterOutlined, SearchOutlined } from "@ant-design/icons";

const { Title } = Typography;

const columns = [
  {
    title: "Tiêu đề phòng",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "Chủ trọ",
    dataIndex: "landlord",
    key: "landlord",
  },
  {
    title: "Giá thuê",
    dataIndex: "price",
    key: "price",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    key: "status",
    render: (status) => <Tag>{status}</Tag>,
  },
  {
    title: "Thao tác",
    key: "actions",
    width: 160,
  },
];

const Rooms = () => {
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
          Quản lý phòng trọ
        </Title>

        <Space>
          <Input
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Tìm theo tiêu đề hoặc địa chỉ..."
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
        locale={{ emptyText: "Chưa có bài đăng phòng trọ nào" }}
      />
    </Card>
  );
};

export default Rooms;