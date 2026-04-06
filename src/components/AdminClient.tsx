'use client'

import React, { useState } from 'react'
import { loginAdmin, logoutAdmin, deleteRsvp } from '@/app/actions'
import styles from '@/app/admin/page.module.css'

interface AdminClientProps {
  isAuthenticated: boolean
  rsvps: any[]
}

const AdminClient: React.FC<AdminClientProps> = ({ isAuthenticated, rsvps }) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [isDeleting, setIsDeleting] = useState<number | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setError('')
    
    const result = await loginAdmin(password)
    if (result.error) {
      setError(result.error)
      setIsLoggingIn(false)
    } else {
      // Refresh will be handled by revalidatePath in the action
      window.location.reload()
    }
  }

  const handleLogout = async () => {
    await logoutAdmin()
    window.location.reload()
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this RSVP? This action cannot be undone.')) {
      return
    }

    setIsDeleting(id)
    const result = await deleteRsvp(id) // Action checks the cookie
    if (result.error) {
      alert(result.error)
      setIsDeleting(null)
    } else {
      // revalidatePath in the action will update the server component data
      setIsDeleting(null)
    }
  }

  const handleExportCSV = () => {
    if (rsvps.length === 0) {
      alert('No RSVP data to export.');
      return;
    }

    // Define CSV Headers
    const headers = ['Name', 'Email', 'Attending', 'Guest Count', 'Wishes', 'Date Received'];
    
    // Create CSV rows
    const rows = rsvps.map(rsvp => [
      `"${rsvp.name.replace(/"/g, '""')}"`,
      `"${(rsvp.email || '').replace(/"/g, '""')}"`,
      rsvp.isAttending ? 'Yes' : 'No',
      rsvp.isAttending ? rsvp.guestCount : 0,
      `"${(rsvp.wishes || '').replace(/"/g, '""')}"`,
      new Date(rsvp.createdAt).toLocaleDateString()
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    // Create a Blob and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `wedding-guest-list-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (!isAuthenticated) {
    return (
      <div className={styles.loginOverlay}>
        <div className={styles.loginCard}>
          <h2 className={styles.loginTitle}>Admin Login</h2>
          <form onSubmit={handleLogin} className={styles.loginForm}>
            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className={styles.input}
              />
            </div>
            {error && <p className={styles.errorText}>{error}</p>}
            <button type="submit" disabled={isLoggingIn} className={styles.loginBtn}>
              {isLoggingIn ? 'Verifying...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.adminContent}>
      <div className={styles.adminHeader}>
        <button onClick={handleExportCSV} className={styles.exportBtn}>
          📥 Export to CSV
        </button>
        <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
      </div>
      
      <section className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Name</th>
              <th className={styles.th}>Status</th>
              <th className={styles.th}>Party Size</th>
              <th className={styles.th}>Email</th>
              <th className={styles.th}>Wishes / Comments</th>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rsvps.map((rsvp: any) => (
              <tr key={rsvp.id} className={styles.tr}>
                <td className={styles.td}><strong>{rsvp.name}</strong></td>
                <td className={styles.td}>
                  <span className={rsvp.isAttending ? styles.badgeYes : styles.badgeNo}>
                    {rsvp.isAttending ? 'Attending' : 'Declined'}
                  </span>
                </td>
                <td className={styles.td}>{rsvp.isAttending ? rsvp.guestCount : '-'}</td>
                <td className={styles.td}>{rsvp.email || '-'}</td>
                <td className={styles.td}>{rsvp.wishes || '-'}</td>
                <td className={styles.td}>{new Date(rsvp.createdAt).toLocaleDateString()}</td>
                <td className={styles.td}>
                  <button
                    onClick={() => handleDelete(rsvp.id)}
                    disabled={isDeleting === rsvp.id}
                    className={styles.deleteBtn}
                  >
                    {isDeleting === rsvp.id ? '...' : '🗑️'}
                  </button>
                </td>
              </tr>
            ))}
            {rsvps.length === 0 && (
              <tr>
                <td colSpan={7} className={styles.td} style={{ textAlign: 'center', padding: '3rem' }}>
                  No RSVPs received yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default AdminClient
