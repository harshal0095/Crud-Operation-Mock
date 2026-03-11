import React, { useState, useEffect, useCallback } from 'react';
import { getUsers, createUser, updateUser, softDeleteUser } from './api';
import UserTable from './Components/Table';
import UserForm from './Components/Form';
import { Search, Plus, Loader2, ChevronLeft, ChevronRight, Users } from 'lucide-react';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalCount, setTotalCount] = useState(0);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data, totalCount } = await getUsers({
        page,
        limit,
        search: searchTerm
      });
      setUsers(data);
      setTotalCount(totalCount);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }, [page, limit, searchTerm]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 400);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (currentUser) {
        await updateUser(currentUser.id, { ...formData, status: true });
      } else {
        await createUser(formData);
      }
      setIsModalOpen(false);
      setCurrentUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Failed to save user. Please check if the server is running.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) {
      try {
        await softDeleteUser(id);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const openEditModal = (user) => {
    setCurrentUser(user);
    setIsModalOpen(true);
  };

  const totalPages = Math.ceil(totalCount / limit);

  return (
    <div className="container">
      <div className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: '1rem', color: 'white' }}>
            <Users size={24} />
          </div>
          <div>
            <h1>User Management</h1>

          </div>
        </div>
        <button className="btn btn-primary" onClick={() => { setCurrentUser(null); setIsModalOpen(true); }}>
          <Plus size={20} /> Add New User
        </button>
      </div>

      <div className="glass-card">
        <div className="controls-row">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
            />
          </div>

          <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}>
            <label style={{ whiteSpace: 'nowrap', color: 'var(--text-muted)' }}>Page Size:</label>
            <select
              value={limit}
              onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}
              style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}
            >
              <option value={5}>5 Records</option>
              <option value={10}>10 Records</option>
              <option value={15}>20 Records</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 0', gap: '1rem' }}>
            <Loader2 className="animate-spin" size={48} color="var(--primary)" />
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Fetching data</p>
          </div>
        ) : (
          <>
            <UserTable
              users={users}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />

            {totalCount > 0 && (
              <div className="pagination">
                <div className="page-btns">
                  <button
                    className="page-btn"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    title="Previous Page"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  {totalPages > 0 && !isNaN(totalPages) && [...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${page === i + 1 ? 'active' : ''}`}
                      onClick={() => setPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    className="page-btn"
                    disabled={page === totalPages || totalPages === 0}
                    onClick={() => setPage(page + 1)}
                    title="Next Page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <UserForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={currentUser}
      />

    </div>
  );
}

export default App;
