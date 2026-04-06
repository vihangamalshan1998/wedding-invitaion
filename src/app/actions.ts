'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

export async function submitRsvp(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string | null
  const attendingValue = formData.get('isAttending') as string
  const isAttending = attendingValue === 'yes'
  const guestCountStr = formData.get('guestCount') as string
  const guestCount = guestCountStr ? parseInt(guestCountStr, 10) : 1
  const wishes = formData.get('wishes') as string | null

  if (!name) {
    return { error: 'Please provide your name.' }
  }

  // If not attending, guestCount doesn't matter (default to 0)
  const finalGuestCount = isAttending ? (guestCount || 1) : 0;
  
  if (isAttending && (isNaN(finalGuestCount) || finalGuestCount < 1)) {
    return { error: 'Please provide a valid number of guests.' }
  }

  try {
    await prisma.rsvp.create({
      data: {
        name,
        email,
        isAttending,
        guestCount: finalGuestCount,
        wishes
      }
    })
    
    // Revalidate admin page so the new RSVP shows up
    revalidatePath('/admin')
    revalidatePath('/')
    
    return { success: true }
  } catch (error) {
    console.error('RSVP Submission Error:', error)
    return { error: 'Failed to submit RSVP. Please try again later.' }
  }
}

export async function getWishes() {
  try {
    const wishes = await prisma.rsvp.findMany({
      where: {
        AND: [
          { wishes: { not: null } },
          { wishes: { not: "" } }
        ]
      },
      select: {
        name: true,
        wishes: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10 // Only show the most recent 10 wishes for the carousel
    })
    return { wishes }
  } catch (error) {
    console.error('Error fetching wishes:', error)
    return { wishes: [] }
  }
}

export async function deleteRsvp(id: number) {
  // Simple check: process.env.ADMIN_PASSWORD must match passwordAttempt
  // OR check if cookie is present
  const adminPassword = process.env.ADMIN_PASSWORD || 'v-and-s-wedding'
  const cookieStore = await cookies()
  const isAdmin = cookieStore.get('admin_session')?.value === adminPassword

  if (!isAdmin) {
    return { error: 'Unauthorized deletion attempt.' }
  }

  try {
    await prisma.rsvp.delete({
      where: { id }
    })
    revalidatePath('/admin')
    revalidatePath('/') // Revalidate home for wishes carousel
    return { success: true }
  } catch (error) {
    console.error('RSVP Deletion Error:', error)
    return { error: 'Failed to delete record.' }
  }
}

export async function loginAdmin(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD || 'v-and-s-wedding'
  
  if (password === adminPassword) {
    const cookieStore = await cookies()
    cookieStore.set('admin_session', adminPassword, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 // 24 hours
    })
    return { success: true }
  }
  
  return { error: 'Invalid password' }
}

export async function logoutAdmin() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_session')
  revalidatePath('/admin')
  return { success: true }
}
