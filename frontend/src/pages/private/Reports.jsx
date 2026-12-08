import { Button, Card, Input, Space, Table, Tag, Typography } from "antd";
import { FilterOutlined, SearchOutlined } from "@ant-design/icons";

const { Title } = Typography;

const columns = [
  {
    title: "Người báo cáo",
    dataIndex: "reporter",
    key: "reporter",
  },
  {
    title: "Đối tượng bị báo cáo",
    dataIndex: "target",
    key: "target",
  },
  {
    title: "Lý do",
    dataIndex: "reason",
    key: "reason",
  },
  {
    title: "Trạng thái",
    dataIndex: "status",
    key: "status",
    render: (status) => (
      <Tag color={status === "resolved" ? "green" : "orange"}>
        {status === "resolved" ? "Đã xử lý" : "Chờ xử lý"}
      </Tag>
    ),
  },
  {
    title: "Thao tác",
    key: "actions",
    width: 140,
  },
];

const Reports = () => {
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
          Báo cáo vi phạm
        </Title>

        <Space>
          <Input
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            placeholder="Tìm báo cáo..."
            allowClear
            style={{ width: 240 }}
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
        locale={{ emptyText: "Chưa có báo cáo vi phạm nào" }}
      />
    </Card>
  );
};

export default Reports;