import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Dashboard = () => {
    const [medicines, setMedicines] = useState([]);
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const isAdmin = userInfo?.role === 'admin';

    useEffect(() => { fetchMedicines(); }, []);

    const fetchMedicines = async () => {
        try {
            const { data } = await API.get('/medicines');
            setMedicines(data);
        } catch (err) {
            showMessage('error', 'Failed to fetch medicines');
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const handleAddMedicine = async (e) => {
        e.preventDefault();
        try {
            await API.post('/medicines', { name, category, price: Number(price), stock: Number(stock) });
            showMessage('success', 'Medicine added successfully!');
            fetchMedicines(); 
            setName(''); setCategory(''); setPrice(''); setStock(''); 
        } catch (err) {
            showMessage('error', err.response?.data?.message || 'Failed to add medicine');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this?')) return;
        try {
            await API.delete(`/medicines/${id}`);
            showMessage('success', 'Medicine deleted successfully!');
            fetchMedicines(); 
        } catch (err) {
            showMessage('error', err.response?.data?.message || 'Failed to delete medicine');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <div style={styles.container}>
            {/* Header */}
            <header style={styles.header}>
                <div>
                    <h2 style={{ margin: 0, color: '#333' }}>MediTrack Portal</h2>
                    <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                        Logged in as: <strong>{userInfo?.name}</strong> 
                        <span style={isAdmin ? styles.adminBadge : styles.userBadge}>
                            {userInfo?.role.toUpperCase()}
                        </span>
                    </p>
                </div>
                <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </header>

            {/* Notifications */}
            {message.text && (
                <div style={message.type === 'error' ? styles.errorBanner : styles.successBanner}>
                    {message.text}
                </div>
            )}

            {/* Admin Form */}
            {isAdmin && (
                <div style={styles.adminCard}>
                    <h3 style={{ marginTop: 0, color: '#333' }}>➕ Add New Stock</h3>
                    <form onSubmit={handleAddMedicine} style={styles.formRow}>
                        <input type="text" placeholder="Medicine Name" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />
                        <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required style={styles.input} />
                        <input type="number" placeholder="Price ($)" value={price} onChange={(e) => setPrice(e.target.value)} required style={styles.input} />
                        <input type="number" placeholder="Stock Qty" value={stock} onChange={(e) => setStock(e.target.value)} required style={styles.input} />
                        <button type="submit" style={styles.addBtn}>Add Item</button>
                    </form>
                </div>
            )}

            {/* Data Table */}
            <div style={styles.tableCard}>
                <h3 style={{ marginTop: 0, color: '#333' }}>📦 Current Inventory</h3>
                {medicines.length === 0 ? (
                    <p style={{ color: '#777' }}>No medicines found. Inventory is empty.</p>
                ) : (
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHead}>
                                <th style={styles.th}>Name</th>
                                <th style={styles.th}>Category</th>
                                <th style={styles.th}>Price</th>
                                <th style={styles.th}>Stock</th>
                                {isAdmin && <th style={styles.th}>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {medicines.map((med) => (
                                <tr key={med._id} style={styles.tableRow}>
                                    <td style={styles.td}><strong>{med.name}</strong></td>
                                    <td style={styles.td}>{med.category}</td>
                                    <td style={styles.td}>${med.price}</td>
                                    <td style={styles.td}>
                                        <span style={med.stock < 10 ? styles.lowStock : styles.goodStock}>{med.stock} units</span>
                                    </td>
                                    {isAdmin && (
                                        <td style={styles.td}>
                                            <button onClick={() => handleDelete(med._id)} style={styles.deleteBtn}>Remove</button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: { maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginBottom: '20px' },
    adminBadge: { background: '#6f42c1', color: 'white', padding: '3px 8px', borderRadius: '12px', fontSize: '11px', marginLeft: '10px' },
    userBadge: { background: '#17a2b8', color: 'white', padding: '3px 8px', borderRadius: '12px', fontSize: '11px', marginLeft: '10px' },
    logoutBtn: { background: '#dc3545', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
    adminCard: { background: '#f8f9fa', border: '1px solid #e9ecef', padding: '20px', borderRadius: '10px', marginBottom: '20px' },
    formRow: { display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' },
    input: { flex: '1', minWidth: '150px', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' },
    addBtn: { background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', minWidth: '120px' },
    tableCard: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    tableHead: { background: '#f4f7f6', borderBottom: '2px solid #ddd' },
    th: { padding: '15px', color: '#555', fontWeight: 'bold' },
    tableRow: { borderBottom: '1px solid #eee' },
    td: { padding: '15px', color: '#333' },
    lowStock: { background: '#ffe6e6', color: '#d9534f', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' },
    goodStock: { background: '#e6ffed', color: '#28a745', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' },
    deleteBtn: { background: '#fff', color: '#dc3545', border: '1px solid #dc3545', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', transition: '0.2s' },
    successBanner: { background: '#d4edda', color: '#155724', padding: '15px', borderRadius: '6px', marginBottom: '20px', borderLeft: '5px solid #28a745' },
    errorBanner: { background: '#f8d7da', color: '#721c24', padding: '15px', borderRadius: '6px', marginBottom: '20px', borderLeft: '5px solid #dc3545' }
};

export default Dashboard;