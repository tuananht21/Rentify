import { Card, Col, Row, Statistic, Typography } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  HomeOutlined,
  FlagOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

const DashboardAdmin = () => {
  return (
    <Card
      style={{
        borderRadius: 16,
        border: "1px solid #e2e8f0",
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
      }}
      styles={{ body: { padding: 24 } }}
    >
      <div className="mb-6">
        <Title level={4} style={{ marginBottom: 4 }}>
          Tổng quan hệ thống
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Theo dõi nhanh tình hình người dùng, phòng trọ và báo cáo vi phạm.
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, borderColor: "#e2e8f0" }}>
            <Statistic
              title="Người dùng"
              value={0}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, borderColor: "#e2e8f0" }}>
            <Statistic
              title="Chủ trọ"
              value={0}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, borderColor: "#e2e8f0" }}>
            <Statistic
              title="Phòng trọ"
              value={0}
              prefix={<HomeOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, borderColor: "#e2e8f0" }}>
            <Statistic
              title="Báo cáo chờ xử lý"
              value={0}
              prefix={<FlagOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </Card>
  );
};

export default DashboardAdmin;