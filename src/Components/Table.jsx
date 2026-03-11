import React from 'react';
import { Edit, Trash2, Phone, Mail } from 'lucide-react';

const UserTable = ({ users, onEdit, onDelete }) => {
    return (
        <div className="table-responsive">
            <table className="user-table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Contact</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <img src={user.image} alt={user.name} className="user-avatar" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=' + user.name; }} />
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                            <span style={{ fontWeight: 600 }}>{user.name}</span>
                                            <span className={`badge ${user.status ? 'badge-active' : ''}`} style={{ fontSize: '0.75rem', width: 'fit-content', padding: '0.125rem 0.5rem' }}>
                                                {user.status ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                        <Mail size={14} /> {user.email}
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                        <Phone size={14} /> {user.phone}
                                    </div>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-primary" style={{ padding: '0.5rem' }} onClick={() => onEdit(user)}>
                                            <Edit size={16} />
                                        </button>
                                        <button className="btn btn-danger" style={{ padding: '0.5rem' }} onClick={() => onDelete(user.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div >
    );
};

export default UserTable;
