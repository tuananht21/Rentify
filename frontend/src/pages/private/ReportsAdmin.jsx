import { Card, Table, Tag, Typography } from "antd";

const { Title, Paragraph } = Typography;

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

const ReportsAdmin = () => {
  return (
    <section>
      <div className="mb-6">
        <Title level={3} style={{ marginBottom: 4 }}>
          Báo cáo vi phạm
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Xem và xử lý các phản ánh, báo cáo vi phạm từ người dùng.
        </Paragraph>
      </div>

      <Card>
        <Table
          rowKey="_id"
          columns={columns}
          dataSource={[]}
          locale={{ emptyText: "Chưa có báo cáo vi phạm nào" }}
        />
      </Card>
    </section>
  );
};

export default ReportsAdmin;
