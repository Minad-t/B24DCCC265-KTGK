import React from 'react';
import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { Course, Instructor } from '@/services/courseTyping';

interface UpdateFormProps {
  updateModalVisible: boolean;
  onCancel: () => void;
  onSubmit: (values: Partial<Course>) => Promise<void>;
  values: Partial<Course>;
  instructors: Instructor[];
  statusEnum: any;
}

const UpdateForm: React.FC<UpdateFormProps> = (props) => {
  const { updateModalVisible, onCancel, onSubmit, values, instructors, statusEnum } = props;
  const [form] = Form.useForm();

  const instructorOptions = instructors.map((i) => ({ label: i.name, value: i.name }));

  const statusOptions = Object.keys(statusEnum).map((key) => ({
    label: statusEnum[key].text,
    value: key,
  }));

  const handleOk = async () => {
    try {
      const formValues = await form.validateFields();
      // The onSubmit prop from the parent component will handle the API call and closing the modal.
      await onSubmit({ ...values, ...formValues });
    } catch (error) {
      // Validation will fail and the modal will stay open, which is the desired behavior.
      console.log('Validation Failed:', error);
    }
  };

  return (
    <Modal
      destroyOnClose
      title={values.id ? 'Chỉnh sửa khóa học' : 'Thêm mới khóa học'}
      visible={updateModalVisible}
      onCancel={onCancel}
      onOk={handleOk}
    >
      <Form form={form} initialValues={values} layout="vertical" name="update_course_form">
        <Form.Item
          name="name"
          label="Tên khóa học"
          rules={[
            { required: true, message: 'Vui lòng nhập tên khóa học!' },
            { max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' },
          ]}
        >
          <Input placeholder="Nhập tên khóa học" />
        </Form.Item>
        <Form.Item
          name="instructor"
          label="Giảng viên"
          rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
        >
          <Select options={instructorOptions} placeholder="Chọn giảng viên" />
        </Form.Item>
        <Form.Item
          name="studentCount"
          label="Số lượng học viên"
          rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên!' }]}
        >
          <InputNumber min={0} style={{ width: '100%' }} placeholder="Nhập số lượng" />
        </Form.Item>
        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
        >
          <Select options={statusOptions} placeholder="Chọn trạng thái" />
        </Form.Item>
        <Form.Item name="description" label="Mô tả khóa học">
          <Input.TextArea rows={4} placeholder="Nhập mô tả khóa học (hỗ trợ HTML)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdateForm;