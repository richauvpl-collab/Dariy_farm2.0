import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Trash2, Eye, EyeOff, Search, Phone, MapPin, Package2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'http://localhost/dairy-farm-saas/backend/api/enquiries-list.php?action=list'
      );
      const data = await response.json();
      if (data.success) {
        setEnquiries(data.data);
      } else {
        toast.error(data.message || 'Failed to load enquiries');
      }
    } catch (err) {
      toast.error('Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this enquiry?')) return;

    try {
      const response = await fetch(
        `http://localhost/dairy-farm-saas/backend/api/enquiries-list.php?action=delete&id=${id}`,
        { method: 'DELETE' }
      );
      const data = await response.json();
      if (data.success) {
        setEnquiries(prev => prev.filter(e => e.id !== id));
        toast.success('Enquiry deleted');
      } else {
        toast.error(data.message || 'Failed to delete');
      }
    } catch (err) {
      toast.error('Failed to delete enquiry');
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      const response = await fetch(
        'http://localhost/dairy-farm-saas/backend/api/enquiries-list.php?action=mark_read',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        }
      );
      const data = await response.json();
      if (data.success) {
        setEnquiries(prev =>
          prev.map(e => (e.id === id ? { ...e, is_read: 1 } : e))
        );
        toast.success('Marked as read');
      }
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const openModal = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setShowModal(true);
    if (!enquiry.is_read) {
      handleMarkAsRead(enquiry.id);
    }
  };

  const filtered = enquiries.filter(e => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      e.product_name.toLowerCase().includes(q) ||
      e.customer_name.toLowerCase().includes(q) ||
      e.mobile_number.includes(q) ||
      (e.message || '').toLowerCase().includes(q) ||
      e.address.toLowerCase().includes(q)
    );
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(46,125,50,.12)', color: '#2E7D32' }}>
            <Package2 size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Product Enquiries</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage customer product enquiries ({enquiries.length})</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-soft)' }} />
            <input
              type="text"
              placeholder="Search by product, name, phone, message or address..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:ring-opacity-20 transition"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ background: 'rgba(46,125,50,.05)' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Product</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Quantity</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Customer</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Phone</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Message</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Status</th>
                <th className="px-6 py-4 text-right text-sm font-bold" style={{ color: 'var(--text)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-green-500 rounded-full"></div>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-gray-500">No enquiries found</td>
                </tr>
              ) : (
                filtered.map((enquiry, idx) => (
                  <tr key={enquiry.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900 dark:text-white">{enquiry.product_name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{enquiry.quantity ?? '—'}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{enquiry.customer_name}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Phone size={16} style={{ color: '#2E7D32' }} />
                      {enquiry.mobile_number}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 truncate max-w-xs">{enquiry.message || '—'}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                      {new Date(enquiry.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        enquiry.is_read
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {enquiry.is_read ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2 flex justify-end">
                      <button
                        onClick={() => openModal(enquiry)}
                        className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition"
                        title="View details"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(enquiry.id)}
                        className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && selectedEnquiry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-96 overflow-y-auto shadow-2xl"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Enquiry Details</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Product: {selectedEnquiry.product_name}</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Customer Name</label>
                <p className="text-gray-900 dark:text-white">{selectedEnquiry.customer_name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Mobile Number</label>
                  <p className="text-gray-900 dark:text-white flex items-center gap-2">
                    <Phone size={16} style={{ color: '#2E7D32' }} />
                    {selectedEnquiry.mobile_number}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Quantity</label>
                  <p className="text-gray-900 dark:text-white">{selectedEnquiry.quantity ?? '—'}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Product</label>
                <p className="text-gray-900 dark:text-white">{selectedEnquiry.product_name}</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Address</label>
                <p className="text-gray-900 dark:text-white flex items-start gap-2">
                  <MapPin size={16} style={{ color: '#2E7D32' }} className="flex-shrink-0 mt-1" />
                  {selectedEnquiry.address}
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <p className="text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">{selectedEnquiry.message || 'No message'}</p>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
                Received: {new Date(selectedEnquiry.created_at).toLocaleString()}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
              <button
                onClick={() => handleDelete(selectedEnquiry.id)}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition"
              >
                <Trash2 size={18} className="inline mr-2" /> Delete
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold rounded-xl transition"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
