import React, { useState } from 'react';

function FeePage() {
    const [fees, setFees] = useState([
        { id: 1, student: 'Sara Ali', amount: 500, status: 'Paid', due: '2026-01-10' },
        { id: 2, student: 'John Smith', amount: 600, status: 'Unpaid', due: '2026-01-20' },
        { id: 3, student: 'Ahmad Khan', amount: 550, status: 'Paid', due: '2026-01-15' },
    ]);
    const [student, setStudent] = useState('');
    const [amount, setAmount] = useState('');
    const [due, setDue] = useState('');
    const [status, setStatus] = useState('Unpaid');

    const handleAddFee = (e) => {
        e.preventDefault();
        if (!student || !amount || !due) return;
        setFees([
            ...fees,
            { id: fees.length + 1, student, amount: parseFloat(amount), status, due }
        ]);
        setStudent('');
        setAmount('');
        setDue('');
        setStatus('Unpaid');
    };

    return (
        <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
            <h1>Fees</h1>
            <p>Manage student fees here.</p>
            <form onSubmit={handleAddFee} style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center', background: '#f3f4f6', padding: 16, borderRadius: 10 }}>
                <input type="text" placeholder="Student Name" value={student} onChange={e => setStudent(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1' }} />
                <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1', width: 100 }} />
                <input type="date" value={due} onChange={e => setDue(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1' }} />
                <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1' }}>
                    <option value="Paid">Paid</option>
                    <option value="Unpaid">Unpaid</option>
                </select>
                <button type="submit" style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 20px', fontWeight: 600 }}>Add Fee</button>
            </form>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(99,102,241,0.04)' }}>
                <thead>
                    <tr style={{ background: '#6366f1', color: '#fff' }}>
                        <th style={{ padding: '10px' }}>Student</th>
                        <th style={{ padding: '10px' }}>Amount</th>
                        <th style={{ padding: '10px' }}>Due Date</th>
                        <th style={{ padding: '10px' }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {fees.map(fee => (
                        <tr key={fee.id} style={{ background: fee.status === 'Paid' ? '#578557' : '#822b2b'  }}>
                            <td style={{ padding: '10px' }}>{fee.student}</td>
                            <td style={{ padding: '10px' }}>${fee.amount}</td>
                            <td style={{ padding: '10px' }}>{fee.due}</td>
                            <td style={{ padding: '10px', color: fee.status === 'Paid' ? '#450a4c' : '#dc2626', fontWeight: 600 }}>{fee.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default FeePage;