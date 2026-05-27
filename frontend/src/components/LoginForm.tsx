typescript
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button, Form, Input, message } from 'antd';

const LoginForm: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Email is required'),
      password: Yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        // Simulate login request
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error('Login failed');
        }

        message.success('Login successful');
        // Redirect to home page or dashboard
      } catch (error) {
        message.error('Login failed. Please check your credentials.');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <Form form={formik.form} onFinish={formik.handleSubmit}>
      <Form.Item name="email" label="Email">
        <Input placeholder="Enter email" />
      </Form.Item>
      <Form.Item name="password" label="Password">
        <Input.Password placeholder="Enter password" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Login
        </Button>
      </Form.Item>
      <Form.Item>
        <Link to="/register">Don't have an account? Register</Link>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;