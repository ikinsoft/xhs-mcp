import { NextRequest, NextResponse } from 'next/server'
import { 
  getWeatherDataWithFallback, 
  fetchRealForecastData,
  fetchWeatherByCoordinates,
  formatWeatherText,
  getApiStatus 
} from '../../lib/weatherService'

// 处理 GET 请求
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const location = searchParams.get('location')
    const units = searchParams.get('units') as 'metric' | 'imperial' || 'metric'
    
    // API状态检查
    if (searchParams.get('test') === 'status') {
      const apiStatus = getApiStatus()
      return NextResponse.json({
        api_configured: apiStatus.configured,
        provider: apiStatus.provider,
        message: apiStatus.message,
        requires_key: true,
        setup_instructions: apiStatus.setup_instructions
      })
    }
    
    if (!location) {
      return NextResponse.json({
        error: 'Missing required parameter: location',
        example: '/api/weather?location=Beijing,China&units=metric',
        supported_formats: [
          'City name: Beijing',
          'City,Country: Beijing,China',
          'City,State,Country: New York,NY,US'
        ],
        note: 'For best results, use format: "City, Country"'
      }, { status: 400 })
    }

    // 获取天气数据
    const weatherData = await getWeatherDataWithFallback(location, units)
    const formattedText = formatWeatherText(weatherData)

    return NextResponse.json({
      success: true,
      location: weatherData.location,
      coordinates: weatherData.coordinates,
      weather: {
        temperature: weatherData.temperature,
        feels_like: weatherData.feels_like,
        temp_min: weatherData.temp_min,
        temp_max: weatherData.temp_max,
        humidity: weatherData.humidity,
        pressure: weatherData.pressure,
        wind_speed: weatherData.wind_speed,
        wind_direction: weatherData.wind_direction,
        wind_direction_text: weatherData.wind_direction_text,
        description: weatherData.description,
        description_zh: weatherData.description_zh,
        main: weatherData.main,
        icon: weatherData.icon,
        icon_url: weatherData.icon_url,
        visibility: weatherData.visibility,
        cloudiness: weatherData.cloudiness,
        sunrise: weatherData.sunrise,
        sunset: weatherData.sunset
      },
      formatted_text: formattedText,
      source: weatherData.source,
      units: weatherData.units,
      timestamp: weatherData.timestamp,
      note: weatherData.note || null
    })

  } catch (error) {
    console.error('Weather API error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return NextResponse.json({
      success: false,
      error: errorMessage,
      timestamp: new Date().toISOString(),
      help: [
        'Try using format: "City, Country" (e.g., "Beijing, China")',
        'Check if the location name is correct',
        'Ensure WEATHER_API_KEY is configured in .env file',
        'Wait a moment and try again if rate limited'
      ]
    }, { status: 500 })
  }
}

// 处理 POST 请求
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { location, units = 'metric', days = 3, lat, lon } = body
    
    let weatherData
    
    if (lat !== undefined && lon !== undefined) {
      // 通过坐标获取天气
      weatherData = await fetchWeatherByCoordinates(lat, lon, units)
    } else if (!location) {
      return NextResponse.json({
        error: 'Missing required parameter: location',
        example: { location: 'Beijing, China', units: 'metric' }
      }, { status: 400 })
    } else if (body.type === 'forecast') {
      // 获取天气预报
      const apiStatus = getApiStatus()
      let forecastData
      
      if (apiStatus.configured) {
        forecastData = await fetchRealForecastData(location, units, days)
      } else {
        // 模拟预报数据
        forecastData = {
          location,
          units,
          forecast: [
            {
              date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
              temperature: { average: 16, min: 10, max: 18 },
              feels_like: 15,
              humidity: 50,
              pressure: 1012,
              wind_speed: 10,
              description: 'Sunny'
            }
          ].slice(0, days),
          source: 'mock',
          note: 'Using mock forecast data. Configure WEATHER_API_KEY for real data.'
        }
      }
      
      return NextResponse.json({
        success: true,
        type: 'forecast',
        parameters: { location, units, days },
        data: forecastData,
        timestamp: new Date().toISOString()
      })
    } else {
      // 获取当前天气
      weatherData = await getWeatherDataWithFallback(location, units)
    }

    const formattedText = formatWeatherText(weatherData)

    return NextResponse.json({
      success: true,
      type: 'current',
      parameters: lat !== undefined ? { lat, lon, units } : { location, units },
      result: formattedText,
      data: weatherData,
      timestamp: weatherData.timestamp
    })

  } catch (error) {
    console.error('Weather API error:', error)
    
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    }, { status: 500 })
  }
}

// 处理 OPTIONS 请求（CORS）
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
      'Access-Control-Max-Age': '86400'
    }
  })
}