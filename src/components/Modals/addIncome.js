import React, { useState } from "react";
import { Button, Modal, Input, DatePicker, Select, Form } from "antd";

function AddIncomeModal({
  isIncomeModalVisible,
  handleIncomeCancel,
  onFinish,
}) {
  const [isOtherTag, setIsOtherTag] = useState(false);
  const [form] = Form.useForm();

  return (
    <Modal
      title="Add Income"
      open={isIncomeModalVisible}
      onCancel={() => {
        setIsOtherTag(false);
        form.resetFields();
        handleIncomeCancel();
      }}
      footer={null}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => {
          onFinish(values, "income");
          setIsOtherTag(false);
          form.resetFields();
        }}
      >
        {/* NAME */}
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter income name" }]}
        >
          <Input className="custom-input" />
        </Form.Item>

        {/* AMOUNT */}
        <Form.Item
          label="Amount"
          name="amount"
          rules={[{ required: true, message: "Please enter amount" }]}
        >
          <Input type="number" className="custom-input" />
        </Form.Item>

        {/* DATE */}
        <Form.Item
          label="Date"
          name="date"
          rules={[{ required: true, message: "Please select date" }]}
        >
          <DatePicker className="custom-input" format="YYYY-MM-DD" />
        </Form.Item>

        {/* TAG */}
        <Form.Item
          label="Tag"
          name="tag"
          rules={[{ required: true, message: "Please select a tag" }]}
        >
          <Select
            className="select-input-2"
            onChange={(value) => {
              setIsOtherTag(value === "others");
            }}
          >
            <Select.Option value="salary">Salary</Select.Option>
            <Select.Option value="freelance">Freelance</Select.Option>
            <Select.Option value="investment">Investment</Select.Option>
            <Select.Option value="others">Others</Select.Option>
          </Select>
        </Form.Item>

        {/* CUSTOM TAG */}
        {isOtherTag && (
          <Form.Item label="Other Tag" name="customTag">
            <Input
              className="custom-input"
              placeholder="Enter custom category"
            />
          </Form.Item>
        )}

        {/* SUBMIT */}
        <Form.Item>
          <Button type="primary" htmlType="submit" className="btn-btn-blue">
            Add Income
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default AddIncomeModal;
