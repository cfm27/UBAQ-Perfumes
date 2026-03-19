import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'

const UPLOAD_DIR = '/home/z/my-project/upload'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ 
        error: 'Invalid file type. Only images are allowed (JPEG, PNG, GIF, WebP)' 
      }, { status: 400 })
    }
    
    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json({ 
        error: 'File too large. Maximum size is 10MB' 
      }, { status: 400 })
    }
    
    // Generate unique filename
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(2, 8)
    const ext = path.extname(file.name) || '.jpg'
    const filename = `${timestamp}-${randomStr}${ext}`
    
    // Ensure upload directory exists
    if (!existsSync(UPLOAD_DIR)) {
      await mkdir(UPLOAD_DIR, { recursive: true })
    }
    
    // Write file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const filePath = path.join(UPLOAD_DIR, filename)
    
    await writeFile(filePath, buffer)
    
    // Return the URL to access the file
    const url = `/api/files/${filename}`
    
    return NextResponse.json({ 
      success: true, 
      url,
      filename,
      originalName: file.name,
      size: file.size,
      type: file.type,
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json({ 
      error: 'Failed to upload file' 
    }, { status: 500 })
  }
}

export async function GET() {
  try {
    const { readdir } = await import('fs/promises')
    
    // List all files in upload directory
    const files = await readdir(UPLOAD_DIR)
    
    // Filter only image files
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
    const images = files.filter(file => 
      imageExtensions.includes(path.extname(file).toLowerCase())
    )
    
    const imageList = images.map(filename => ({
      filename,
      url: `/api/files/${filename}`,
    }))
    
    return NextResponse.json({ 
      success: true, 
      images: imageList 
    })
  } catch (error) {
    console.error('Error listing files:', error)
    return NextResponse.json({ 
      error: 'Failed to list files' 
    }, { status: 500 })
  }
}
