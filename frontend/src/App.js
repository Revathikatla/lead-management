// ============================================
// LEAD MANAGEMENT SYSTEM - PRODUCTION QUALITY
// React Hooks + Axios + Responsive Design
// ============================================
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    source: 'Call'
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const API_URL = 'http://localhost:5000';

  // ============================================
  // FETCH ALL LEADS - GET /leads
  // ============================================
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`${API_URL}/leads`);
      setLeads(response.data);
      setFilteredLeads(response.data);
    } catch (err) {
      setError('Failed to fetch leads. Please ensure the backend is running on port 5000.');
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load leads on component mount
  useEffect(() => {
    fetchLeads();
  }, []);

  // ============================================
  // SEARCH FUNCTIONALITY
  // ============================================
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    
    if (term.trim() === '') {
      setFilteredLeads(leads);
    } else {
      const filtered = leads.filter(lead =>
        lead.name.toLowerCase().includes(term)
      );
      setFilteredLeads(filtered);
    }
  };

  // ============================================
  // FORM INPUT CHANGE HANDLER
  // ============================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  // ============================================
  // ADD NEW LEAD - POST /leads
  // ============================================
  const handleAddLead = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    // Validation
    if (!formData.name.trim()) {
      setError('Lead name is required.');
      return;
    }

    if (!formData.phone.trim()) {
      setError('Phone number is required.');
      return;
    }

    if (formData.phone.trim().length < 10) {
      setError('Phone number must be at least 10 digits.');
      return;
    }

    try {
      setSubmitting(true);
      const response = await axios.post(`${API_URL}/leads`, formData);
      
      // Add new lead to the list
      setLeads(prev => [response.data, ...prev]);
      setFilteredLeads(prev => [response.data, ...prev]);
      
      // Clear form
      setFormData({ name: '', phone: '', source: 'Call' });
      
      // Show success message
      setSuccessMessage(`Lead "${response.data.name}" added successfully!`);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to add lead. Please try again.');
      console.error('Error adding lead:', err);
    } finally {
      setSubmitting(false);
    }
  };

  // ============================================
  // UPDATE LEAD STATUS - PUT /leads/:id
  // ============================================
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      setError('');
      const response = await axios.put(`${API_URL}/leads/${id}`, {
        status: newStatus
      });
      
      // Update leads array
      const updatedLeads = leads.map(lead =>
        lead.id === id ? response.data : lead
      );
      setLeads(updatedLeads);
      
      // Update filtered leads
      const updatedFiltered = filteredLeads.map(lead =>
        lead.id === id ? response.data : lead
      );
      setFilteredLeads(updatedFiltered);
      
      setSuccessMessage(`Status updated to "${newStatus}"`);
      setTimeout(() => setSuccessMessage(''), 2000);
    } catch (err) {
      setError('Failed to update lead status.');
      console.error('Error updating status:', err);
    }
  };

  // ============================================
  // DELETE LEAD - DELETE /leads/:id
  // ============================================
  const handleDeleteLead = async (id) => {
    const leadName = filteredLeads.find(l => l.id === id)?.name;
    
    if (window.confirm(`Are you sure you want to delete "${leadName}"?`)) {
      try {
        setError('');
        await axios.delete(`${API_URL}/leads/${id}`);
        
        // Remove from leads array
        const updatedLeads = leads.filter(lead => lead.id !== id);
        setLeads(updatedLeads);
        
        // Remove from filtered leads
        const updatedFiltered = filteredLeads.filter(lead => lead.id !== id);
        setFilteredLeads(updatedFiltered);
        
        setSuccessMessage(`Lead "${leadName}" deleted successfully.`);
        setTimeout(() => setSuccessMessage(''), 2000);
      } catch (err) {
        setError('Failed to delete lead.');
        console.error('Error deleting lead:', err);
      }
    }
  };

  // ============================================
  // DASHBOARD STATISTICS
  // ============================================
  const totalLeads = leads.length;
  const convertedLeads = leads.filter(lead => lead.status === 'Converted').length;
  const conversionRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0;

  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">Lead Management System</h1>
          <p className="app-subtitle">Manage and track your sales leads efficiently</p>
        </div>
      </header>

      <div className="container">
        {/* Dashboard Cards */}
        {!loading && (
          <div className="dashboard">
            <div className="dashboard-card">
              <div className="dashboard-card-value">{totalLeads}</div>
              <div className="dashboard-card-label">Total Leads</div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-card-value">{convertedLeads}</div>
              <div className="dashboard-card-label">Converted</div>
            </div>
            <div className="dashboard-card">
              <div className="dashboard-card-value">{conversionRate}%</div>
              <div className="dashboard-card-label">Conversion Rate</div>
            </div>
          </div>
        )}

        {/* Messages */}
        {error && (
          <div className="message message-error">
            <span className="message-icon">✕</span>
            {error}
          </div>
        )}

        {successMessage && (
          <div className="message message-success">
            <span className="message-icon">✓</span>
            {successMessage}
          </div>
        )}

        {/* Add Lead Form */}
        <section className="form-section">
          <h2 className="section-title">Add New Lead</h2>
          <form onSubmit={handleAddLead} className="lead-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Lead Name *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="source">Source</label>
                <select
                  id="source"
                  name="source"
                  value={formData.source}
                  onChange={handleInputChange}
                  disabled={submitting}
                >
                  <option value="Call">Call</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Email">Email</option>
                  <option value="Field">Field</option>
                  <option value="Website">Website</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'Adding...' : 'Add Lead'}
            </button>
          </form>
        </section>

        {/* Search and Leads Section */}
        <section className="leads-section">
          <div className="section-header">
            <h2 className="section-title">
              Leads ({filteredLeads.length}/{totalLeads})
            </h2>
            {leads.length > 0 && (
              <input
                type="text"
                placeholder="Search by name..."
                className="search-input"
                value={searchTerm}
                onChange={handleSearch}
              />
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
              <p className="loading-text">Loading leads...</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && leads.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No leads yet</h3>
              <p>Start by adding your first lead using the form above</p>
            </div>
          )}

          {/* No Search Results */}
          {!loading && leads.length > 0 && filteredLeads.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No results found</h3>
              <p>No leads match "{searchTerm}". Try a different search.</p>
            </div>
          )}

          {/* Leads Grid */}
          {!loading && filteredLeads.length > 0 && (
            <div className="leads-grid">
              {filteredLeads.map(lead => (
                <div key={lead.id} className="lead-card">
                  <div className="lead-header">
                    <h3 className="lead-name">{lead.name}</h3>
                    <span className={`status-badge status-${lead.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {lead.status}
                    </span>
                  </div>

                  <div className="lead-info">
                    <div className="lead-detail">
                      <span className="detail-label">📞 Phone:</span>
                      <span className="detail-value">{lead.phone}</span>
                    </div>
                    <div className="lead-detail">
                      <span className="detail-label">📝 Source:</span>
                      <span className="detail-value">{lead.source}</span>
                    </div>
                  </div>

                  <div className="lead-actions">
                    <div className="status-buttons">
                      <button
                        className="btn btn-status btn-interested"
                        onClick={() => handleUpdateStatus(lead.id, 'Interested')}
                        title="Mark as Interested"
                      >
                        Interested
                      </button>
                      <button
                        className="btn btn-status btn-not-interested"
                        onClick={() => handleUpdateStatus(lead.id, 'Not Interested')}
                        title="Mark as Not Interested"
                      >
                        Not Interested
                      </button>
                      <button
                        className="btn btn-status btn-converted"
                        onClick={() => handleUpdateStatus(lead.id, 'Converted')}
                        title="Mark as Converted"
                      >
                        Converted
                      </button>
                    </div>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteLead(lead.id)}
                      title="Delete lead"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Lead Management System. Professional CRM Solution.</p>
      </footer>
    </div>
  );
};

export default App;
