import { Link } from 'react-router-dom';


export default function Header() {
const logout = () => {
localStorage.removeItem('token');
window.location.href = '/';
};


return (
<header style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
<h1>OralVis Healthcare</h1>
<nav>
<Link to="/upload">Upload</Link> |{' '}
<Link to="/viewer">Viewer</Link> |{' '}
<button onClick={logout}>Logout</button>
</nav>
</header>
);
}