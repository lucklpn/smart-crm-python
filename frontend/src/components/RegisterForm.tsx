typescript
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TailwindInput, TailwindButton } from '../ui/TailwindComponents';

const RegisterForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement registration logic here
    console.log('Registering user:', email, password);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white shadow-lg rounded">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <TailwindInput
        type="email"
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <TailwindInput
        type="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <TailwindButton type="submit" className="mt-4">
        Register
      </TailwindButton>
      <p className="mt-2 text-center">
        Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
      </p>
    </form>
  );
};

export default RegisterForm;