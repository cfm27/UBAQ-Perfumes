import { NextRequest, NextResponse } from 'next/server'
import { createBackup, listBackups, deleteBackup, restoreBackup, getBackupStats } from '@/lib/backup'

// GET - List all backups
export async function GET() {
  try {
    const [backups, stats] = await Promise.all([
      listBackups(),
      getBackupStats(),
    ])
    
    return NextResponse.json({
      success: true,
      backups,
      stats: {
        ...stats,
        totalSizeFormatted: formatBytes(stats.totalSize),
      },
    })
  } catch (error) {
    console.error('Error listing backups:', error)
    return NextResponse.json({ error: 'Failed to list backups' }, { status: 500 })
  }
}

// POST - Create a new backup
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, filename, name } = body
    
    switch (action) {
      case 'create': {
        const backup = await createBackup(name)
        return NextResponse.json({
          success: true,
          message: 'Backup created successfully',
          backup: {
            ...backup,
            sizeFormatted: formatBytes(backup.size),
          },
        })
      }
      
      case 'restore': {
        if (!filename) {
          return NextResponse.json({ error: 'Filename required' }, { status: 400 })
        }
        
        await restoreBackup(filename)
        return NextResponse.json({
          success: true,
          message: 'Database restored successfully',
        })
      }
      
      case 'delete': {
        if (!filename) {
          return NextResponse.json({ error: 'Filename required' }, { status: 400 })
        }
        
        await deleteBackup(filename)
        return NextResponse.json({
          success: true,
          message: 'Backup deleted successfully',
        })
      }
      
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('Backup action error:', error)
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Backup action failed',
    }, { status: 500 })
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
