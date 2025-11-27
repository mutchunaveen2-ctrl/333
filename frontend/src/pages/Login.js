import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", values);
      if (res && res.data) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        message.success("Login success");
        navigate("/home");
      }
    } catch (err) {
      message.error("Invalid login details");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Email" name="email">
          <Input placeholder="Enter email" />
        </Form.Item>
        <Form.Item label="Password" name="password">
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading}>
          Login
        </Button>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </Form>
    </div>
  );
}

export default Login;
