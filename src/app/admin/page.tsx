import prisma from '@/lib/prisma'
import styles from './page.module.css'
import Link from 'next/link'
import { cookies } from 'next/headers'
import AdminClient from '@/components/AdminClient'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const cookieStore = await cookies()
  const adminPassword = process.env.ADMIN_PASSWORD || 'v-and-s-wedding'
  const isAuthenticated = cookieStore.get('admin_session')?.value === adminPassword

  const rsvps = await prisma.rsvp.findMany({
    orderBy: { createdAt: 'desc' }
  })

  const totalResponses = rsvps.length
  const totalAttendingGuests = rsvps
    .filter((r: any) => r.isAttending)
    .reduce((sum: number, r: any) => sum + r.guestCount, 0)
  const yesCount = rsvps.filter((r: any) => r.isAttending).length
  const noCount = rsvps.filter((r: any) => !r.isAttending).length

  return (
    <div className={styles.adminContainer}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <h1 className={styles.title}>RSVP Dashboard</h1>
          <Link href="/" className={styles.backLink}>&larr; Back to Invitation</Link>
        </div>
      </header>

      {isAuthenticated && (
        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statTitle}>Total Responses</div>
            <div className={styles.statValue}>{totalResponses}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTitle}>Invites Accepted</div>
            <div className={styles.statValue}>{yesCount}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTitle}>Invites Declined</div>
            <div className={styles.statValue}>{noCount}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTitle}>Total Guests Attending</div>
            <div className={styles.statValue}>{totalAttendingGuests}</div>
          </div>
        </section>
      )}

      <AdminClient isAuthenticated={isAuthenticated} rsvps={rsvps} />
    </div>
  )
}
