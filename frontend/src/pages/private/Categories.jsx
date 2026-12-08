import { Button, Card, Table, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title } = Typography;

const columns = [
  {
    title: "Tên danh mục",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Slug",
    dataIndex: "slug",
    key: "slug",
  },
  {
    title: "Mô tả",
    dataIndex: "description",
    key: "description",
  },
  {
    title: "Thao tác",
    key: "actions",
    width: 160,
  },
];

const Categories = () => {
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
          Quản lý danh mục
        </Title>

        <Button type="primary" icon={<PlusOutlined />}>
          Thêm danh mục
        </Button>
      </div>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={[]}
        locale={{ emptyText: "Chưa có danh mục phòng trọ nào" }}
      />
    </Card>
  );
};

export default Categories;