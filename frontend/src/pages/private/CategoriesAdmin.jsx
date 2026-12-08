import { Button, Card, Space, Table, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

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

const CategoriesAdmin = () => {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Title level={3} style={{ marginBottom: 4 }}>
            Quản lý danh mục
          </Title>
          <Paragraph type="secondary" style={{ marginBottom: 0 }}>
            Thêm, chỉnh sửa hoặc xóa các loại hình cho thuê trên hệ thống.
          </Paragraph>
        </div>

        <Button type="primary" icon={<PlusOutlined />}>
          Thêm danh mục
        </Button>
      </div>

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Table
            rowKey="_id"
            columns={columns}
            dataSource={[]}
            locale={{ emptyText: "Chưa có danh mục phòng trọ nào" }}
          />
        </Space>
      </Card>
    </section>
  );
};

export default CategoriesAdmin;
