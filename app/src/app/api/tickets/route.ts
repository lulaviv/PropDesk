import { NextRequest, NextResponse } from 'next/server'
import getDb from '@/lib/db'
import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'

async function isAuthenticated() {
  const token = cookies().get('admin_token')?.value
  return token ? verifyToken(token) : false
}

export async function GET(request: NextRequest) {
  const email = new URL(request.url).searchParams.get('email')
  const db = getDb()

  if (email) {
    const tickets = db.prepare(`
      SELECT t.*, p.name as property_name
      FROM tickets t
      LEFT JOIN properties p ON t.property_id = p.id
      WHERE t.tenant_email = ?
      ORDER BY t.created_at DESC
    `).all(email)
    return NextResponse.json(tickets)
  }

  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const tickets = db.prepare(`
    SELECT t.*, p.name as property_name
    FROM tickets t
    LEFT JOIN properties p ON t.property_id = p.id
    ORDER BY
      CASE t.priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 WHEN 'normal' THEN 3 ELSE 4 END,
      t.created_at DESC
  `).all()
  return NextResponse.json(tickets)
}

export async function POST(request: NextRequest) {
  const { property_id, tenant_name, tenant_email, tenant_phone, title, description, category, priority } =
    await request.json()

  if (!property_id || !tenant_name?.trim() || !tenant_email?.trim() || !title?.trim() || !description?.trim()) {
    return NextResponse.json({ error: 'Required fields missing' }, { status: 400 })
  }

  const db = getDb()
  const result = db.prepare(`
    INSERT INTO tickets (property_id, tenant_name, tenant_email, tenant_phone, title, description, category, priority)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    property_id,
    tenant_name.trim(),
    tenant_email.trim(),
    tenant_phone?.trim() || null,
    title.trim(),
    description.trim(),
    category || 'general',
    priority || 'normal',
  )

  return NextResponse.json({ id: result.lastInsertRowid }, { status: 201 })
}
