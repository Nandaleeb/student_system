import React, { useState } from 'react';

export default function NewFeature() {
    const [notes, setNotes] = useState([
        { id: 1, student: 'Sara Ali', note: 'Excellent in math, needs improvement in English.' },
        { id: 2, student: 'John Smith', note: 'Active in class, participates well.' },
    ]);
    const [student, setStudent] = useState('');
    const [note, setNote] = useState('');

    const handleAddNote = (e) => {
        e.preventDefault();
        if (!student || !note) return;
        setNotes([
            ...notes,
            { id: notes.length + 1, student, note }
        ]);
        setStudent('');
        setNote('');
    };

    return (
        <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
            <h2 style={{ color: '#6366f1', fontWeight: 700 }}>Student Performance Tracker</h2>
            <p style={{ marginBottom: 16 }}>Add and view notes or ratings for each student to track their performance over time.</p>
            <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center', background: '#f3f4f6', padding: 16, borderRadius: 10 }}>
                <input type="text" placeholder="Student Name" value={student} onChange={e => setStudent(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1' }} />
                <input type="text" placeholder="Performance Note" value={note} onChange={e => setNote(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #6366f1', width: 250 }} />
                <button type="submit" style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 20px', fontWeight: 600 }}>Add Note</button>
            </form>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(99,102,241,0.04)' }}>
                <thead>
                    <tr style={{ background: '#6366f1', color: '#fff' }}>
                        <th style={{ padding: '10px' }}>Student</th>
                        <th style={{ padding: '10px' }}>Performance Note</th>
                    </tr>
                </thead>
                <tbody>
                    {notes.map(n => (
                        <tr key={n.id}>
                            <td style={{ padding: '10px', fontWeight: 600 , color: '#614113' }}>{n.student}</td>
                            <td style={{ padding: '10px', color: '#e0586a', fontWeight: 600 }}>{n.note}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}