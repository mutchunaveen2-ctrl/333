import React from "react";
import { Form, Input, Button, message } from "antd";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", values);
      message.success("Registered successfully");
      navigate("/");
    } catch (err) {
      message.error("Registration failed");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>

      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Name" name="name">
          <Input placeholder="Enter name" />
        </Form.Item>

        <Form.Item label="Email" name="email">
          <Input placeholder="Enter email" />
        </Form.Item>

        <Form.Item label="Password" name="password">
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        <Button type="primary" htmlType="submit">Register</Button>

        <p>
          Already have account? <Link to="/">Login</Link>
        </p>
      </Form>
    </div>
  );
}

export default Register;
