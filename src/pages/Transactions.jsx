import React, { useState, useEffect } from 'react';
import api from '../api';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { format } from 'date-fns';
import { Download, Trash, Plus } from 'lucide-react';

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [newTx, setNewTx] = useState({ description: '', amount: '', type: 'expense', category_id: 1, date: format(new Date(), 'yyyy-MM-dd') });

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        const res = await api.get('/transactions.php');
        setTransactions(res.data);
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        await api.post('/transactions.php', newTx);
        setShowForm(false);
        fetchTransactions();
        setNewTx({ ...newTx, description: '', amount: '' });
    };

    const handleDelete = async (id) => {
        if (confirm('Are you sure?')) {
            await api.delete(`/transactions.php?id=${id}`);
            fetchTransactions();
        }
    };

    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text('Transaction Report', 14, 22);
        const tableData = transactions.map(t => [t.date, t.description, t.type, t.amount]);
        doc.autoTable({
            head: [['Date', 'Description', 'Type', 'Amount']],
            body: tableData,
            startY: 30,
        });
        doc.save('report.pdf');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h1>Transactions</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={exportPDF} className="btn"><Download size={20} /> Export PDF</button>
                    <button onClick={() => setShowForm(true)} className="btn btn-primary"><Plus size={20} /> Add New</button>
                </div>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <h3>Add Transaction</h3>
                    <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '1rem', alignItems: 'end' }}>
                        <input className="input" placeholder="Description" value={newTx.description} onChange={e => setNewTx({ ...newTx, description: e.target.value })} required />
                        <input className="input" type="number" placeholder="Amount" value={newTx.amount} onChange={e => setNewTx({ ...newTx, amount: e.target.value })} required />
                        <select className="input" value={newTx.type} onChange={e => setNewTx({ ...newTx, type: e.target.value })}>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                        <input className="input" type="date" value={newTx.date} onChange={e => setNewTx({ ...newTx, date: e.target.value })} required />
                        <button type="submit" className="btn btn-primary">Save</button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(t => (
                            <tr key={t.id}>
                                <td>{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                                <td>{t.description}</td>
                                <td>{t.category_name || '-'}</td>
                                <td className={t.type === 'income' ? 'amount-income' : 'amount-expense'}>
                                    {t.type === 'income' ? '+' : '-'}${Number(t.amount).toFixed(2)}
                                </td>
                                <td>
                                    <button onClick={() => handleDelete(t.id)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                        <Trash size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {transactions.length === 0 && <tr><td colSpan="5" style={{ textAlign: 'center' }}>No transactions found</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Transactions;
