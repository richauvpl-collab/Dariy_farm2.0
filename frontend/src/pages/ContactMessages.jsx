import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Trash2, Eye, Search, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'http://localhost/dairy-farm-saas/backend/api/messages-list.php?action=list'
      );
      const data = await response.json();
      if (data.success) {
        setMessages(data.data);
      } else {
        toast.error(data.message || 'Failed to load messages');
      }
    } catch (err) {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;

    try {
      const response = await fetch(
        `http://localhost/dairy-farm-saas/backend/api/messages-list.php?action=delete&id=${id}`,
        { method: 'DELETE' }
      );
      const data = await response.json();
      if (data.success) {
        setMessages(prev => prev.filter(m => m.id !== id));
        toast.success('Message deleted');
      } else {
        toast.error(data.message || 'Failed to delete');
      }
    } catch (err) {
      toast.error('Failed to delete message');
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      const response = await fetch(
        'http://localhost/dairy-farm-saas/backend/api/messages-list.php?action=mark_read',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id })
        }
      );
      const data = await response.json();
      if (data.success) {
        setMessages(prev =>
          prev.map(m => (m.id === id ? { ...m, is_read: 1 } : m))
        );
        toast.success('Marked as read');
      }
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  const openModal = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
    if (!message.is_read) {
      handleMarkAsRead(message.id);
    }
  };

  const filtered = messages.filter(m => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.mobile_number.includes(q) ||
      m.address.toLowerCase().includes(q) ||
      (m.message || '').toLowerCase().includes(q)
    );
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(46,125,50,.12)', color: '#2E7D32' }}>
            <Mail size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Contact Messages</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage customer contact form messages ({messages.length})</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-soft)' }} />
            <input
              type="text"
              placeholder="Search by name, email, phone or address..."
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
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Email</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Phone</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Date</th>
                <th className="px-6 py-4 text-left text-sm font-bold" style={{ color: 'var(--text)' }}>Status</th>
                <th className="px-6 py-4 text-right text-sm font-bold" style={{ color: 'var(--text)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin w-8 h-8 border-4 border-gray-300 border-t-green-500 rounded-full"></div>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">No messages found</td>
                </tr>
              ) : (
                filtered.map((message, idx) => (
                  <tr key={message.id} style={{ borderTop: '1px solid #e5e7eb' }}>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-900 dark:text-white">{message.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 text-sm">{message.email}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                      <Phone size={16} style={{ color: '#2E7D32' }} />
                      {message.mobile_number}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                      {new Date(message.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        message.is_read
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {message.is_read ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2 flex justify-end">
                      <button
                        onClick={() => openModal(message)}
                        className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400 transition"
                        title="View details"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(message.id)}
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

      {showModal && selectedMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-800 rounded-3xl max-w-2xl w-full max-h-96 overflow-y-auto shadow-2xl"
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Message Details</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">From: {selectedMessage.name}</p>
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
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                <p className="text-gray-900 dark:text-white">{selectedMessage.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                  <p className="text-gray-900 dark:text-white break-all text-sm">
                    <a href={`mailto:${selectedMessage.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {selectedMessage.email}
                    </a>
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Mobile Number</label>
                  <p className="text-gray-900 dark:text-white flex items-center gap-2">
                    <Phone size={16} style={{ color: '#2E7D32' }} />
                    <a href={`tel:${selectedMessage.mobile_number}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {selectedMessage.mobile_number}
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Address</label>
                <p className="text-gray-900 dark:text-white flex items-start gap-2">
                  <MapPin size={16} style={{ color: '#2E7D32' }} className="flex-shrink-0 mt-1" />
                  {selectedMessage.address}
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <p className="text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-700 p-3 rounded-lg whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
                Received: {new Date(selectedMessage.created_at).toLocaleString()}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
              <button
                onClick={() => handleDelete(selectedMessage.id)}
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
