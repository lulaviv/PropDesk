import { NextRequest, NextResponse } from 'next/server'
import getDb from '@/lib/db'
import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'

async function isAuthenticated() {
  const token = cookies().get('admin_token')?.value
  return token ? verifyToken(token) : false
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  getDb().prepare('DELETE FROM properties WHERE id = ?').run(params.id)
  return NextResponse.json({ success: true })
}
