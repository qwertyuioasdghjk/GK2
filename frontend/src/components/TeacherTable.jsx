import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, Input, Avatar, Typography } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import TeacherDrawer from './TeacherDrawer';
import { getTeachers } from '../services/api';

const { Title, Text } = Typography;

const TeacherTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const fetchTeachers = async (page = 1) => {
    setLoading(true);
    try {
      const response = await getTeachers(page, pagination.pageSize);
      setData(response.data.teachers);
      setPagination({ ...pagination, current: page, total: response.data.totalPages * pagination.pageSize });
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleTableChange = (pagination) => {
    fetchTeachers(pagination.current);
  };

  const columns = [
    {
      title: 'Mã GV',
      dataIndex: 'code',
      key: 'code',
    },
    {
      title: 'Giáo viên',
      key: 'teacher',
      render: (_, record) => (
        <Space>
          <Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${record.code}`} />
          <div>
            <div><strong>{record.userId?.name}</strong></div>
            <div style={{ fontSize: '12px', color: 'gray' }}>{record.userId?.email}</div>
            <div style={{ fontSize: '12px', color: 'gray' }}>{record.userId?.phoneNumber}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Học vị cao nhất',
      key: 'highestDegree',
      render: (_, record) => {
        if (!record.degrees || record.degrees.length === 0) return <span>-</span>;
        // Simple logic for highest degree, assumes first is highest or you could sort
        const highest = record.degrees[0]; 
        return (
          <div>
            <div>{highest.type}</div>
            <div style={{ fontSize: '12px', color: 'gray' }}>{highest.major}</div>
          </div>
        );
      }
    },
    {
      title: 'Chức vụ',
      key: 'position',
      render: (_, record) => {
        return record.teacherPositionsId?.map(pos => pos.name).join(', ') || '-';
      }
    },
    {
      title: 'Địa chỉ',
      key: 'address',
      render: (_, record) => record.userId?.address || '-'
    },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_, record) => (
        <Tag color={record.isActive ? 'green' : 'red'}>
          {record.isActive ? 'Đang công tác' : 'Nghỉ việc'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: () => (
        <Space size="middle">
          <a>Chi tiết</a>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Danh sách giáo viên</Title>
        <Space>
          <Input placeholder="Tìm kiếm giáo viên" prefix={<SearchOutlined />} />
          <Button icon={<ReloadOutlined />} onClick={() => fetchTeachers(1)} />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerVisible(true)}>
            Tạo mới
          </Button>
        </Space>
      </div>

      <Table 
        columns={columns} 
        dataSource={data} 
        rowKey="_id"
        loading={loading}
        pagination={pagination}
        onChange={handleTableChange}
      />

      <TeacherDrawer 
        visible={drawerVisible} 
        onClose={() => setDrawerVisible(false)} 
        onSuccess={() => {
          setDrawerVisible(false);
          fetchTeachers(1);
        }}
      />
    </div>
  );
};

export default TeacherTable;
