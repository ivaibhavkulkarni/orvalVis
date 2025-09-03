import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { jwtDecode } from 'jwt-decode';


interface JWTPayload {
id: number;
role: string;
exp: number;
}


export default function LoginPage() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();


const handleLogin = async (e: React.FormEvent) => {
e.preventDefault();
try {
const res = await api.post('/auth/login', { email, password });
const token = res.data.token;
localStorage.setItem('token', token);
const decoded = jwtDecode<JWTPayload>(token);
if (decoded.role === 'Technician') navigate('/upload');
else if (decoded.role === 'Dentist') navigate('/viewer');
} catch (err: any) {
setError(err.response?.data?.error || 'Login failed');
}
};


return (
<div>
<h2>Login</h2>
<form onSubmit={handleLogin}>
<input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
/>
<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
/>
<button type="submit">Login</button>
</form>
{error && <p style={{ color: 'red' }}>{error}</p>}
</div>
);
}