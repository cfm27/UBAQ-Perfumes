'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Key,
  User,
  Bell,
  Shield,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  CheckCircle,
  Loader2,
  Save,
  TestTube,
  Settings as SettingsIcon,
  Database,
  Cloud,
  Download,
  Trash2,
  RefreshCw,
  Plus,
  RotateCcw,
  Clock,
  HardDrive,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'

interface BackupInfo {
  filename: string
  path: string
  size: number
  createdAt: string
}

interface BackupStats {
  totalBackups: number
  totalSize: number
  totalSizeFormatted: string
  oldestBackup: string | null
  newestBackup: string | null
}

export default function AdminSettingsPage() {
  const { toast } = useToast()
  
  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [changingPassword, setChangingPassword] = useState(false)
  
  // Email settings state
  const [emailSettings, setEmailSettings] = useState({
    orderConfirmation: true,
    orderStatusUpdate: true,
    adminNotifications: true,
    marketingEmails: false,
  })
  const [testingEmail, setTestingEmail] = useState(false)
  const [testEmailAddress, setTestEmailAddress] = useState('')
  
  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState({
    pushNotifications: false,
    smsNotifications: false,
    emailNotifications: true,
    soundAlerts: true,
  })
  
  // Email config status
  const [emailConfigured, setEmailConfigured] = useState<boolean | null>(null)
  
  // Backup state
  const [backups, setBackups] = useState<BackupInfo[]>([])
  const [backupStats, setBackupStats] = useState<BackupStats | null>(null)
  const [loadingBackups, setLoadingBackups] = useState(false)
  const [creatingBackup, setCreatingBackup] = useState(false)
  const [restoringBackup, setRestoringBackup] = useState<string | null>(null)
  const [deletingBackup, setDeletingBackup] = useState<string | null>(null)
  
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }
  
  // Check email configuration on mount
  useEffect(() => {
    fetch('/api/email')
      .then(res => res.json())
      .then(data => setEmailConfigured(data.configured))
      .catch(() => setEmailConfigured(false))
  }, [])
  
  // Fetch backups on mount
  useEffect(() => {
    fetchBackups()
  }, [])
  
  const fetchBackups = async () => {
    setLoadingBackups(true)
    try {
      const response = await fetch('/api/backup')
      const data = await response.json()
      if (data.success) {
        setBackups(data.backups)
        setBackupStats(data.stats)
      }
    } catch (error) {
      console.error('Error fetching backups:', error)
    } finally {
      setLoadingBackups(false)
    }
  }
  
  const handleCreateBackup = async () => {
    setCreatingBackup(true)
    try {
      const response = await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create' }),
      })
      const data = await response.json()
      if (data.success) {
        toast({
          title: 'Success',
          description: 'Backup created successfully',
        })
        fetchBackups()
      } else {
        throw new Error(data.error || 'Failed to create backup')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to create backup',
        variant: 'destructive',
      })
    } finally {
      setCreatingBackup(false)
    }
  }
  
  const handleRestoreBackup = async (filename: string) => {
    if (!confirm('Are you sure? This will replace the current database with the backup. A pre-restore backup will be created automatically.')) {
      return
    }
    setRestoringBackup(filename)
    try {
      const response = await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'restore', filename }),
      })
      const data = await response.json()
      if (data.success) {
        toast({
          title: 'Success',
          description: 'Database restored successfully. Please refresh the page.',
        })
        fetchBackups()
      } else {
        throw new Error(data.error || 'Failed to restore backup')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to restore backup',
        variant: 'destructive',
      })
    } finally {
      setRestoringBackup(null)
    }
  }
  
  const handleDeleteBackup = async (filename: string) => {
    if (!confirm('Are you sure you want to delete this backup?')) {
      return
    }
    setDeletingBackup(filename)
    try {
      const response = await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete', filename }),
      })
      const data = await response.json()
      if (data.success) {
        toast({
          title: 'Success',
          description: 'Backup deleted successfully',
        })
        fetchBackups()
      } else {
        throw new Error(data.error || 'Failed to delete backup')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete backup',
        variant: 'destructive',
      })
    } finally {
      setDeletingBackup(null)
    }
  }

  const handlePasswordChange = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast({
        title: 'Error',
        description: 'New passwords do not match',
        variant: 'destructive',
      })
      return
    }
    
    if (passwordForm.newPassword.length < 6) {
      toast({
        title: 'Error',
        description: 'Password must be at least 6 characters',
        variant: 'destructive',
      })
      return
    }
    
    setChangingPassword(true)
    
    try {
      const response = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(passwordForm),
      })
      
      const data = await response.json()
      
      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Password changed successfully',
        })
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        })
      } else {
        throw new Error(data.error || 'Failed to change password')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to change password',
        variant: 'destructive',
      })
    } finally {
      setChangingPassword(false)
    }
  }
  
  const handleTestEmail = async () => {
    if (!testEmailAddress) {
      toast({
        title: 'Error',
        description: 'Please enter an email address',
        variant: 'destructive',
      })
      return
    }
    
    setTestingEmail(true)
    
    try {
      const response = await fetch('/api/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'test',
          to: testEmailAddress,
        }),
      })
      
      const data = await response.json()
      
      if (data.success) {
        toast({
          title: 'Success',
          description: 'Test email sent successfully!',
        })
      } else {
        throw new Error(data.error || 'Failed to send test email')
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to send test email',
        variant: 'destructive',
      })
    } finally {
      setTestingEmail(false)
    }
  }
  
  const handleSaveSettings = async () => {
    toast({
      title: 'Settings Saved',
      description: 'Your settings have been saved successfully',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your admin settings and preferences</p>
      </div>

      <Tabs defaultValue="security" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Email</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">System</span>
          </TabsTrigger>
        </TabsList>

        {/* Security Tab */}
        <TabsContent value="security">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Change Password
                </CardTitle>
                <CardDescription>
                  Update your admin password. Make sure to use a strong password.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      placeholder="Enter current password"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                    placeholder="Enter new password"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      placeholder="Confirm new password"
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button 
                  onClick={handlePasswordChange} 
                  disabled={changingPassword || !passwordForm.currentPassword || !passwordForm.newPassword}
                >
                  {changingPassword ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Changing...
                    </>
                  ) : (
                    <>
                      <Key className="mr-2 h-4 w-4" />
                      Change Password
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Admin Profile
                </CardTitle>
                <CardDescription>
                  Your admin account information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white text-xl font-bold">
                    A
                  </div>
                  <div>
                    <p className="font-medium text-lg">Admin User</p>
                    <p className="text-muted-foreground text-sm">admin@ubaq.com</p>
                    <Badge className="mt-1" variant="outline">Super Admin</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Email Tab */}
        <TabsContent value="email">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Configuration
                  {emailConfigured === null ? (
                    <Badge variant="secondary">Checking...</Badge>
                  ) : emailConfigured ? (
                    <Badge variant="default" className="bg-green-500">Configured</Badge>
                  ) : (
                    <Badge variant="destructive">Not Configured</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  Email service status and testing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {emailConfigured ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-500/10 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Email service is configured and ready</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={testEmailAddress}
                        onChange={(e) => setTestEmailAddress(e.target.value)}
                        placeholder="Enter email to send test"
                        className="flex-1"
                      />
                      <Button onClick={handleTestEmail} disabled={testingEmail}>
                        {testingEmail ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <TestTube className="mr-2 h-4 w-4" />
                            Send Test
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-200">
                      <p className="text-yellow-700 font-medium mb-2">Email not configured</p>
                      <p className="text-sm text-muted-foreground mb-3">
                        Set up Resend for email notifications:
                      </p>
                      <ol className="text-sm space-y-1 text-muted-foreground list-decimal list-inside">
                        <li>Sign up at <a href="https://resend.com" target="_blank" rel="noopener" className="text-primary underline">resend.com</a></li>
                        <li>Get your API key from the dashboard</li>
                        <li>Add to .env: <code className="bg-muted px-1 rounded">RESEND_API_KEY=re_xxxxx</code></li>
                        <li>Add: <code className="bg-muted px-1 rounded">EMAIL_FROM=noreply@yourdomain.com</code></li>
                        <li>Verify your domain for production use</li>
                      </ol>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Email Settings</CardTitle>
                <CardDescription>
                  Configure which emails to send
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">Send confirmation email when order is placed</p>
                  </div>
                  <Switch
                    checked={emailSettings.orderConfirmation}
                    onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, orderConfirmation: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Status Updates</p>
                    <p className="text-sm text-muted-foreground">Send email when order status changes</p>
                  </div>
                  <Switch
                    checked={emailSettings.orderStatusUpdate}
                    onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, orderStatusUpdate: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Admin Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive notifications for new orders</p>
                  </div>
                  <Switch
                    checked={emailSettings.adminNotifications}
                    onCheckedChange={(checked) => setEmailSettings({ ...emailSettings, adminNotifications: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Choose how you want to be notified
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive updates via email</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, emailNotifications: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Smartphone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">SMS Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive updates via SMS</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, smsNotifications: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Browser push notifications</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, pushNotifications: checked })}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Sound Alerts</p>
                      <p className="text-sm text-muted-foreground">Play sound for new orders</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificationSettings.soundAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, soundAlerts: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Database Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Database Type</p>
                    <p className="font-medium">SQLite</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Database File</p>
                    <p className="font-medium">db/custom.db</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Cloud className="h-5 w-5" />
                      Database Backups
                    </CardTitle>
                    <CardDescription>
                      Manage your database backups
                    </CardDescription>
                  </div>
                  <Button onClick={handleCreateBackup} disabled={creatingBackup}>
                    {creatingBackup ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="mr-2 h-4 w-4" />
                    )}
                    Create Backup
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Backup Stats */}
                {backupStats && (
                  <div className="grid gap-4 sm:grid-cols-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Backups</p>
                      <p className="text-xl font-bold">{backupStats.totalBackups}</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Size</p>
                      <p className="text-xl font-bold">{backupStats.totalSizeFormatted}</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Oldest</p>
                      <p className="text-sm font-medium">{backupStats.oldestBackup ? new Date(backupStats.oldestBackup).toLocaleDateString() : 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Newest</p>
                      <p className="text-sm font-medium">{backupStats.newestBackup ? new Date(backupStats.newestBackup).toLocaleDateString() : 'N/A'}</p>
                    </div>
                  </div>
                )}
                
                <Separator />
                
                {/* Backup List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Backup History</h4>
                    <Button variant="ghost" size="sm" onClick={fetchBackups} disabled={loadingBackups}>
                      {loadingBackups ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <RefreshCw className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  
                  {loadingBackups ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mt-2">Loading backups...</p>
                    </div>
                  ) : backups.length === 0 ? (
                    <div className="text-center py-8 bg-muted rounded-lg">
                      <HardDrive className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No backups yet</p>
                      <p className="text-sm text-muted-foreground">Click "Create Backup" to make your first backup</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {backups.map((backup) => (
                        <div 
                          key={backup.filename} 
                          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border"
                        >
                          <div className="flex items-center gap-3">
                            <Database className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-sm">{backup.filename}</p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span>{(backup.size / 1024).toFixed(1)} KB</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {new Date(backup.createdAt).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRestoreBackup(backup.filename)}
                              disabled={restoringBackup === backup.filename}
                              title="Restore this backup"
                            >
                              {restoringBackup === backup.filename ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <RotateCcw className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteBackup(backup.filename)}
                              disabled={deletingBackup === backup.filename}
                              className="text-red-500 hover:text-red-700"
                              title="Delete this backup"
                            >
                              {deletingBackup === backup.filename ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-600">
                    <strong>Note:</strong> Automatic backups are created when you update the application. 
                    Maximum 10 backups are kept. Older backups are automatically deleted.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
