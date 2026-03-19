import { copyFile, mkdir, readdir, stat, unlink, writeFile } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

const DB_PATH = '/home/z/my-project/db/custom.db'
const BACKUP_DIR = '/home/z/my-project/backups'
const MAX_BACKUPS = 10 // Keep last 10 backups

export interface BackupInfo {
  filename: string
  path: string
  size: number
  createdAt: Date
}

/**
 * Create a backup of the database
 */
export async function createBackup(name?: string): Promise<BackupInfo> {
  // Ensure backup directory exists
  if (!existsSync(BACKUP_DIR)) {
    await mkdir(BACKUP_DIR, { recursive: true })
  }
  
  // Check if database exists
  if (!existsSync(DB_PATH)) {
    throw new Error('Database file not found')
  }
  
  // Generate backup filename
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const filename = name 
    ? `backup-${name}-${timestamp}.db`
    : `backup-${timestamp}.db`
  const backupPath = path.join(BACKUP_DIR, filename)
  
  // Copy database file
  await copyFile(DB_PATH, backupPath)
  
  // Get file stats
  const stats = await stat(backupPath)
  
  // Clean up old backups
  await cleanupOldBackups()
  
  return {
    filename,
    path: backupPath,
    size: stats.size,
    createdAt: new Date(),
  }
}

/**
 * List all backups
 */
export async function listBackups(): Promise<BackupInfo[]> {
  if (!existsSync(BACKUP_DIR)) {
    return []
  }
  
  const files = await readdir(BACKUP_DIR)
  const backups: BackupInfo[] = []
  
  for (const file of files) {
    if (file.endsWith('.db')) {
      const filePath = path.join(BACKUP_DIR, file)
      const stats = await stat(filePath)
      backups.push({
        filename: file,
        path: filePath,
        size: stats.size,
        createdAt: stats.mtime,
      })
    }
  }
  
  // Sort by creation date, newest first
  return backups.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

/**
 * Delete a backup
 */
export async function deleteBackup(filename: string): Promise<boolean> {
  const backupPath = path.join(BACKUP_DIR, filename)
  
  // Security check - ensure the file is in the backup directory
  const resolvedPath = path.resolve(backupPath)
  if (!resolvedPath.startsWith(BACKUP_DIR)) {
    throw new Error('Invalid backup path')
  }
  
  if (existsSync(resolvedPath)) {
    await unlink(resolvedPath)
    return true
  }
  
  return false
}

/**
 * Restore from a backup
 */
export async function restoreBackup(filename: string): Promise<boolean> {
  const backupPath = path.join(BACKUP_DIR, filename)
  
  // Security check
  const resolvedPath = path.resolve(backupPath)
  if (!resolvedPath.startsWith(BACKUP_DIR)) {
    throw new Error('Invalid backup path')
  }
  
  if (!existsSync(resolvedPath)) {
    throw new Error('Backup file not found')
  }
  
  // Create a backup of current database before restore
  if (existsSync(DB_PATH)) {
    const preRestoreBackup = path.join(BACKUP_DIR, `pre-restore-${Date.now()}.db`)
    await copyFile(DB_PATH, preRestoreBackup)
  }
  
  // Restore the backup
  await copyFile(resolvedPath, DB_PATH)
  
  return true
}

/**
 * Clean up old backups, keeping only the most recent ones
 */
async function cleanupOldBackups(): Promise<void> {
  const backups = await listBackups()
  
  if (backups.length > MAX_BACKUPS) {
    const toDelete = backups.slice(MAX_BACKUPS)
    for (const backup of toDelete) {
      await deleteBackup(backup.filename)
    }
  }
}

/**
 * Get backup storage info
 */
export async function getBackupStats(): Promise<{
  totalBackups: number
  totalSize: number
  oldestBackup: Date | null
  newestBackup: Date | null
}> {
  const backups = await listBackups()
  
  return {
    totalBackups: backups.length,
    totalSize: backups.reduce((sum, b) => sum + b.size, 0),
    oldestBackup: backups.length > 0 ? backups[backups.length - 1].createdAt : null,
    newestBackup: backups.length > 0 ? backups[0].createdAt : null,
  }
}

/**
 * Schedule automatic backup (for use with cron jobs)
 */
export async function scheduledBackup(): Promise<void> {
  try {
    console.log('Starting scheduled backup...')
    const backup = await createBackup('scheduled')
    console.log(`Backup created: ${backup.filename}`)
  } catch (error) {
    console.error('Scheduled backup failed:', error)
    throw error
  }
}
