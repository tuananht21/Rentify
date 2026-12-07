import { Card, Input, Space, Table, Tag, Typography } from "antd";

const { Title, Paragraph } = Typography;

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

const RoomsAdmin = () => {
  return (
    <section>
      <div className="mb-6">
        <Title level={3} style={{ marginBottom: 4 }}>
          Quản lý phòng trọ
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Kiểm duyệt các bài đăng phòng trọ mới và xử lý tin không hợp lệ.
        </Paragraph>
      </div>

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Input.Search
            placeholder="Tìm theo tiêu đề hoặc địa chỉ phòng..."
            allowClear
            style={{ maxWidth: 320 }}
          />
          <Table
            rowKey="_id"
            columns={columns}
            dataSource={[]}
            locale={{ emptyText: "Chưa có bài đăng phòng trọ nào" }}
          />
        </Space>
      </Card>
    </section>
  );
};

export default RoomsAdmin;
