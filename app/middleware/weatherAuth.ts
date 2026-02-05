import { NextRequest, NextResponse } from 'next/server'

export async function weatherAuthMiddleware(request: NextRequest) {
  // 检查API密钥是否配置
  const apiKey = process.env.WEATHER_API_KEY
  
  if (!apiKey || apiKey === 'your_openweathermap_api_key') {
    return NextResponse.json({
      error: 'Weather API not configured',
      message: 'Please configure WEATHER_API_KEY in environment variables',
      instructions: [
        '1. Register at https://openweathermap.org/',
        '2. Get your API key from https://home.openweathermap.org/api_keys',
        '3. Add WEATHER_API_KEY=your_key_here to .env file'
      ]
    }, { status: 503 })
  }
  
  // 继续处理请求
  return NextResponse.next()
}