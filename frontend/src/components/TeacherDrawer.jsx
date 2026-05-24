import React, { useState, useEffect } from 'react';
import { Drawer, Form, Button, Col, Row, Input, Select, DatePicker, Space, Divider, message } from 'antd';
import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { createTeacher, getPositions } from '../services/api';

const { Option } = Select;

const TeacherDrawer = ({ visible, onClose, onSuccess }) => {
  const [form] = Form.useForm();
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (visible) {
      fetchPositions();
    }
  }, [visible]);

  const fetchPositions = async () => {
    try {
      const res = await getPositions();
      setPositions(res.data);
    } catch (error) {
      console.error('Failed to fetch positions');
    }
  };

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      const payload = {
        name: values.name,
        email: values.email,
        phoneNumber: values.phoneNumber,
        address: values.address,
        identity: values.identity,
        dob: values.dob.format('YYYY-MM-DD'),
        teacherPositionsId: values.teacherPositionsId,
        degrees: values.degrees || []
      };

      await createTeacher(payload);
      message.success('Tạo giáo viên thành công!');
      form.resetFields();
      onSuccess();
    } catch (error) {
      console.error(error);
      message.error('Có lỗi xảy ra!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer
      title="Tạo mới giáo viên"
      width={720}
      onClose={onClose}
      open={visible}
      styles={{
        body: { paddingBottom: 80 },
      }}
      extra={
        <Space>
          <Button onClick={onClose}>Hủy</Button>
          <Button onClick={onSubmit} type="primary" loading={loading}>
            Lưu
          </Button>
        </Space>
      }
    >
      <Form layout="vertical" form={form} hideRequiredMark>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="phoneNumber" label="Số điện thoại" rules={[{ required: true, message: 'Vui lòng nhập SĐT' }]}>
              <Input placeholder="Nhập số điện thoại" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
              <Input placeholder="Nhập email" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="identity" label="Số CCCD" rules={[{ required: true, message: 'Vui lòng nhập CCCD' }]}>
              <Input placeholder="Nhập số CCCD" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="address" label="Địa chỉ" rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}>
              <Input placeholder="Nhập địa chỉ" />
            </Form.Item>
          </Col>
        </Row>
        
        <Divider />
        <h3>Thông tin công tác</h3>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item name="teacherPositionsId" label="Vị trí công tác" rules={[{ required: true, message: 'Vui lòng chọn vị trí' }]}>
              <Select mode="multiple" placeholder="Chọn vị trí công tác">
                {positions.map(pos => (
                  <Option key={pos._id} value={pos._id}>{pos.name}</Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Divider />
        <h3>Học vị</h3>
        <Form.List name="degrees">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                  <Form.Item
                    {...restField}
                    name={[name, 'type']}
                    rules={[{ required: true, message: 'Loại' }]}
                  >
                    <Select placeholder="Bậc">
                      <Option value="Cử nhân">Cử nhân</Option>
                      <Option value="Thạc sĩ">Thạc sĩ</Option>
                      <Option value="Tiến sĩ">Tiến sĩ</Option>
                    </Select>
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'school']}
                    rules={[{ required: true, message: 'Trường' }]}
                  >
                    <Input placeholder="Trường học" />
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'major']}
                    rules={[{ required: true, message: 'Chuyên ngành' }]}
                  >
                    <Input placeholder="Chuyên ngành" />
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'year']}
                    rules={[{ required: true, message: 'Năm' }]}
                  >
                    <Input placeholder="Năm tốt nghiệp" />
                  </Form.Item>
                  <MinusCircleOutlined onClick={() => remove(name)} />
                </Space>
              ))}
              <Form.Item>
                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                  Thêm học vị
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Drawer>
  );
};

export default TeacherDrawer;
