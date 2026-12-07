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
    <section>
      <div className="mb-6">
        <Title level={3} style={{ marginBottom: 4 }}>
          Tổng quan hệ thống
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: 0 }}>
          Theo dõi nhanh tình hình người dùng, phòng trọ và báo cáo vi phạm.
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Người dùng"
              value={0}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Chủ trọ"
              value={0}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Phòng trọ"
              value={0}
              prefix={<HomeOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Báo cáo chờ xử lý"
              value={0}
              prefix={<FlagOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </section>
  );
};

export default DashboardAdmin