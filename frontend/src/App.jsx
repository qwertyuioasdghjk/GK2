import React, { useState } from 'react';
import { Layout, Menu, Typography, ConfigProvider } from 'antd';
import { UserOutlined, SettingOutlined } from '@ant-design/icons';
import TeacherTable from './components/TeacherTable';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

function App() {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider theme="light">
          <div style={{ height: 32, margin: 16, background: 'rgba(0, 0, 0, 0.2)' }} />
          <Menu defaultSelectedKeys={['1']} mode="inline">
            <Menu.Item key="1" icon={<UserOutlined />}>
              Quản lý giáo viên
            </Menu.Item>
            <Menu.Item key="2" icon={<SettingOutlined />}>
              Cài đặt
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout className="site-layout">
          <Header style={{ padding: 0, background: '#fff' }} />
          <Content style={{ margin: '0 16px' }}>
            <div style={{ padding: 24, minHeight: 360 }}>
              <TeacherTable />
            </div>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
