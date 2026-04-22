import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Button, message, Popconfirm, Table, Form, Input, Select, Row, Col, Space, Badge, Card } from 'antd';
import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import type { SorterResult } from 'antd/es/table/interface';
import { addCourse, deleteCourse, getCourses, getInstructors, updateCourse } from '@/services/course';
import { STATUS_ENUM, STATUS_OPTIONS } from '@/services/courseConstant';
import type { Course, Instructor } from '@/services/courseTyping';
import UpdateForm from './components/UpdateForm';
import { useRequest } from 'umi';

const CourseManagement: React.FC = () => {
  const [updateModalVisible, handleUpdateModalVisible] = useState<boolean>(false);
  const [currentRow, setCurrentRow] = useState<Course | undefined>();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
  });
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [sorter, setSorter] = useState<SorterResult<Course>>({});
  const [form] = Form.useForm();

  const { data: instructors } = useRequest(getInstructors);

  const fetchData = async () => {
    setLoading(true);
    try {
      const sortParams: any = {};
      if (sorter.field && sorter.order) {
        sortParams._sort = sorter.field;
        sortParams._order = sorter.order === 'ascend' ? 'asc' : 'desc';
      }

      const allParams = { ...filters, ...sortParams };
      const { data, success } = await getCourses(allParams);

      if (success) {
        const courseData = data || [];
        setCourses(courseData);
        localStorage.setItem('courses', JSON.stringify(courseData));
      }
    } catch (error) {
      message.error('Lấy danh sách khóa học thất bại!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [JSON.stringify(filters), JSON.stringify(sorter)]);

  const handleTableChange = (
    _newPagination: TablePaginationConfig,
    _newFilters: Record<string, any>,
    newSorter: SorterResult<Course> | SorterResult<Course>[],
  ) => {
    setSorter(Array.isArray(newSorter) ? newSorter[0] : newSorter);
  };

  const handleAdd = async (fields: Omit<Course, 'id'>) => {
    const hide = message.loading('Đang thêm');
    try {
      await addCourse({ ...fields });
      hide();
      message.success('Thêm mới thành công');
      fetchData();
      return true;
    } catch (error: any) {
      hide();
      message.error(`Thêm mới thất bại: ${error.data?.errorMessage || 'Vui lòng thử lại!'}`);
      return false;
    }
  };

  const handleUpdate = async (id: number, fields: Partial<Omit<Course, 'id'>>) => {
    const hide = message.loading('Đang cập nhật');
    try {
      await updateCourse(id, fields);
      hide();
      message.success('Cập nhật thành công');
      fetchData();
      return true;
    } catch (error: any) {
      hide();
      message.error(`Cập nhật thất bại: ${error.data?.errorMessage || 'Vui lòng thử lại!'}`);
      return false;
    }
  };

  const handleDelete = async (id: number) => {
    const hide = message.loading('Đang xóa');
    try {
      await deleteCourse(id);
      hide();
      message.success('Xóa thành công');
      fetchData();
    } catch (error: any) {
      hide();
      message.error(`Xóa thất bại: ${error.data?.errorMessage || 'Vui lòng thử lại!'}`);
    }
  };

  const columns: ColumnsType<Course> = [
    {
      title: 'ID khóa học',
      dataIndex: 'id',
    },
    {
      title: 'Tên khóa học',
      dataIndex: 'name',
    },
    {
      title: 'Giảng viên',
      dataIndex: 'instructor',
    },
    {
      title: 'Số lượng học viên',
      dataIndex: 'studentCount',
      sorter: true,
      sortOrder: sorter.field === 'studentCount' ? sorter.order : undefined,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status: keyof typeof STATUS_ENUM) => {
        const statusInfo = STATUS_ENUM[status];
        return <Badge status={statusInfo.status as any} text={statusInfo.text} />;
      },
    },
    {
      title: 'Hành động',
      dataIndex: 'option',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setCurrentRow(record);
              handleUpdateModalVisible(true);
            }}
          >
            Chỉnh sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa khóa học này?"
            onConfirm={() => handleDelete(record.id)}
            disabled={record.studentCount > 0}
          >
            <Button type="link" danger icon={<DeleteOutlined />} disabled={record.studentCount > 0}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const renderFilterForm = () => (
    <Form
      form={form}
      onFinish={(values) => {
        const cleanFilters = Object.entries(values).reduce((acc, [key, value]) => {
          if (value) {
            acc[key] = value;
          }
          return acc;
        }, {} as Record<string, any>);
        setFilters(cleanFilters);
      }}
    >
      <Row gutter={24}>
        <Col span={8}>
          <Form.Item name="name" label="Tên khóa học">
            <Input placeholder="Nhập tên khóa học" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="instructor" label="Giảng viên">
            <Select placeholder="Chọn giảng viên" allowClear>
              {instructors?.map((i: Instructor) => (
                <Select.Option key={i.id} value={i.name}>{i.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item name="status" label="Trạng thái">
            <Select options={STATUS_OPTIONS} placeholder="Chọn trạng thái" allowClear />
          </Form.Item>
        </Col>
      </Row>
      <Row>
        <Col span={24} style={{ textAlign: 'right' }}>
          <Space>
            <Button type="primary" htmlType="submit">
              Tìm kiếm
            </Button>
            <Button onClick={() => {
              form.resetFields();
              setFilters({});
            }}>
              Làm mới
            </Button>
          </Space>
        </Col>
      </Row>
    </Form>
  );

  return (
    <PageContainer>
      <Card bordered={false} style={{ marginBottom: 24 }}>
        {renderFilterForm()}
      </Card>
      <Card 
        bordered={false} 
        title="Danh sách khóa học"
        extra={
          <Button
            type="primary"
            key="primary"
            onClick={() => {
              setCurrentRow(undefined);
              handleUpdateModalVisible(true);
            }}
          >
            <PlusOutlined /> Thêm mới
          </Button>
        }
      >
        <Table<Course>
          rowKey="id"
          dataSource={courses}
          columns={columns}
          loading={loading}
          pagination={pagination}
          onChange={handleTableChange}
        />
      </Card>
      <UpdateForm
        onSubmit={async (value) => {
          let success;
          if (currentRow) {
            success = await handleUpdate(currentRow.id, value);
          } else {
            success = await handleAdd(value as Omit<Course, 'id'>);
          }
          if (success) {
            handleUpdateModalVisible(false);
            setCurrentRow(undefined);
          }
        }}
        onCancel={() => {
          handleUpdateModalVisible(false);
          setCurrentRow(undefined);
        }}
        updateModalVisible={updateModalVisible}
        values={currentRow || {}}
        instructors={instructors || []}
        statusEnum={STATUS_ENUM}
      />
    </PageContainer>
  );
};

export default CourseManagement;