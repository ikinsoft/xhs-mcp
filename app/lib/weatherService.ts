// 天气服务模块 - 独立于API路由

// 配置
const WEATHER_API_KEY = process.env.WEATHER_API_KEY
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5'

// 检查API密钥
export function isWeatherApiConfigured(): boolean {
  return !!(WEATHER_API_KEY && WEATHER_API_KEY !== 'your_openweathermap_api_key')
}

// 获取API配置状态
export function getApiStatus() {
  const configured = isWeatherApiConfigured()
  return {
    configured,
    message: configured ? 'API is configured' : 'API key not configured',
    provider: 'OpenWeatherMap',
    free_tier_limit: '1000 calls/day',
    setup_instructions: configured ? null : [
      '1. Register at https://openweathermap.org/',
      '2. Get API key from https://home.openweathermap.org/api_keys',
      '3. Add WEATHER_API_KEY=your_key_here to .env file'
    ]
  }
}

// 获取当前天气数据
export async function fetchRealWeatherData(location: string, units: 'metric' | 'imperial' = 'metric') {
  if (!isWeatherApiConfigured()) {
    throw new Error('Weather API key not configured. Please set WEATHER_API_KEY in environment variables.')
  }

  try {
    console.log(`Fetching weather data for: ${location}, units: ${units}`)
    
    const response = await fetch(
      `${WEATHER_API_URL}/weather?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=${units}`,
      {
        headers: {
          'User-Agent': 'Weather-MCP-Server/1.0',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(10000)
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`OpenWeatherMap API error (${response.status}):`, errorText)
      
      switch (response.status) {
        case 401:
          throw new Error('Invalid API key. Please check your WEATHER_API_KEY configuration.')
        case 404:
          throw new Error(`Location not found: ${location}. Please check the location name.`)
        case 429:
          throw new Error('API rate limit exceeded. Please try again later.')
        default:
          throw new Error(`Weather API error: ${response.status} - ${errorText.slice(0, 100)}`)
      }
    }

    const weatherData = await response.json()
    
    // 计算风向描述
    const windDirection = (deg: number): string => {
      const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
      const index = Math.round(deg / 45) % 8
      return directions[index]
    }

    // 获取天气图标URL
    const getIconUrl = (iconCode: string): string => {
      return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    }

    // 获取天气描述（中文）
    const getWeatherDescription = (main: string, description: string): { en: string, zh: string } => {
      const descriptions: Record<string, { en: string, zh: string }> = {
        'Clear': { en: 'Clear sky', zh: '晴天' },
        'Clouds': { en: 'Cloudy', zh: '多云' },
        'Rain': { en: 'Rainy', zh: '雨天' },
        'Snow': { en: 'Snowy', zh: '雪天' },
        'Thunderstorm': { en: 'Thunderstorm', zh: '雷暴' },
        'Drizzle': { en: 'Drizzle', zh: '毛毛雨' },
        'Mist': { en: 'Misty', zh: '薄雾' },
        'Smoke': { en: 'Smoky', zh: '烟雾' },
        'Haze': { en: 'Hazy', zh: '雾霾' },
        'Fog': { en: 'Foggy', zh: '浓雾' }
      }
      
      return descriptions[main] || { en: description, zh: description }
    }

    const weatherDesc = getWeatherDescription(
      weatherData.weather[0].main,
      weatherData.weather[0].description
    )

    return {
      location: `${weatherData.name}, ${weatherData.sys.country}`,
      coordinates: {
        lat: weatherData.coord.lat,
        lon: weatherData.coord.lon
      },
      temperature: Math.round(weatherData.main.temp),
      feels_like: Math.round(weatherData.main.feels_like),
      temp_min: Math.round(weatherData.main.temp_min),
      temp_max: Math.round(weatherData.main.temp_max),
      humidity: weatherData.main.humidity,
      pressure: weatherData.main.pressure,
      wind_speed: Math.round(weatherData.wind.speed * 10) / 10,
      wind_direction: weatherData.wind.deg,
      wind_direction_text: windDirection(weatherData.wind.deg),
      description: weatherData.weather[0].description,
      description_zh: weatherDesc.zh,
      main: weatherData.weather[0].main,
      icon: weatherData.weather[0].icon,
      icon_url: getIconUrl(weatherData.weather[0].icon),
      visibility: weatherData.visibility ? weatherData.visibility / 1000 : null,
      cloudiness: weatherData.clouds.all,
      sunrise: new Date(weatherData.sys.sunrise * 1000).toISOString(),
      sunset: new Date(weatherData.sys.sunset * 1000).toISOString(),
      units,
      timestamp: new Date().toISOString(),
      source: 'openweathermap',
      raw_data: weatherData
    }
  } catch (error) {
    console.error('Error fetching real weather data:', error)
    
    if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
      throw new Error('Weather service timeout. Please try again later.')
    }
    
    throw error
  }
}

// 获取天气预报数据
export async function fetchRealForecastData(location: string, units: 'metric' | 'imperial' = 'metric', days: number = 3) {
  if (!isWeatherApiConfigured()) {
    throw new Error('Weather API key not configured.')
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/forecast?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=${units}`,
      {
        headers: {
          'User-Agent': 'Weather-MCP-Server/1.0',
          'Accept': 'application/json'
        },
        signal: AbortSignal.timeout(15000)
      }
    )

    if (!response.ok) {
      throw new Error(`Forecast API error: ${response.status}`)
    }

    const forecastData = await response.json()
    
    // 处理预报数据，按天分组
    const dailyForecasts: Record<string, any> = {}
    
    forecastData.list.forEach((item: any) => {
      const date = item.dt_txt.split(' ')[0]
      
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = {
          date,
          temperatures: [],
          feels_like: [],
          humidity: [],
          pressure: [],
          wind_speed: [],
          descriptions: [],
          icons: []
        }
      }
      
      dailyForecasts[date].temperatures.push(item.main.temp)
      dailyForecasts[date].feels_like.push(item.main.feels_like)
      dailyForecasts[date].humidity.push(item.main.humidity)
      dailyForecasts[date].pressure.push(item.main.pressure)
      dailyForecasts[date].wind_speed.push(item.wind.speed)
      dailyForecasts[date].descriptions.push(item.weather[0].description)
      dailyForecasts[date].icons.push(item.weather[0].icon)
    })
    
    // 计算每天的统计值
    const forecast = Object.values(dailyForecasts)
      .slice(0, Math.min(days, 5))
      .map((day: any) => {
        const avgTemp = Math.round(day.temperatures.reduce((a: number, b: number) => a + b, 0) / day.temperatures.length)
        const minTemp = Math.round(Math.min(...day.temperatures))
        const maxTemp = Math.round(Math.max(...day.temperatures))
        
        // 选择最常见的天气描述
        const descriptionCount: Record<string, number> = {}
        day.descriptions.forEach((desc: string) => {
          descriptionCount[desc] = (descriptionCount[desc] || 0) + 1
        })
        const mostCommonDesc = Object.entries(descriptionCount)
          .sort((a, b) => b[1] - a[1])[0][0]
        
        // 选择中午时段的图标
        const icon = day.icons[Math.min(4, day.icons.length - 1)]
        
        return {
          date: day.date,
          temperature: {
            average: avgTemp,
            min: minTemp,
            max: maxTemp,
            morning: Math.round(day.temperatures[2] || avgTemp),
            afternoon: Math.round(day.temperatures[4] || avgTemp),
            evening: Math.round(day.temperatures[6] || avgTemp),
            night: Math.round(day.temperatures[0] || avgTemp)
          },
          feels_like: Math.round(day.feels_like.reduce((a: number, b: number) => a + b, 0) / day.feels_like.length),
          humidity: Math.round(day.humidity.reduce((a: number, b: number) => a + b, 0) / day.humidity.length),
          pressure: Math.round(day.pressure.reduce((a: number, b: number) => a + b, 0) / day.pressure.length),
          wind_speed: Math.round((day.wind_speed.reduce((a: number, b: number) => a + b, 0) / day.wind_speed.length) * 10) / 10,
          description: mostCommonDesc,
          icon: icon,
          icon_url: `https://openweathermap.org/img/wn/${icon}@2x.png`
        }
      })

    return {
      location: `${forecastData.city.name}, ${forecastData.city.country}`,
      coordinates: {
        lat: forecastData.city.coord.lat,
        lon: forecastData.city.coord.lon
      },
      forecast: forecast,
      units,
      timestamp: new Date().toISOString(),
      source: 'openweathermap'
    }
  } catch (error) {
    console.error('Error fetching forecast data:', error)
    throw error
  }
}

// 通过坐标获取天气
export async function fetchWeatherByCoordinates(lat: number, lon: number, units: 'metric' | 'imperial' = 'metric') {
  if (!isWeatherApiConfigured()) {
    throw new Error('Weather API key not configured.')
  }

  try {
    const response = await fetch(
      `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=${units}`,
      {
        headers: {
          'User-Agent': 'Weather-MCP-Server/1.0'
        },
        signal: AbortSignal.timeout(10000)
      }
    )

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`)
    }

    const weatherData = await response.json()
    
    return {
      location: `${weatherData.name}, ${weatherData.sys.country}`,
      coordinates: { lat, lon },
      temperature: Math.round(weatherData.main.temp),
      feels_like: Math.round(weatherData.main.feels_like),
      humidity: weatherData.main.humidity,
      pressure: weatherData.main.pressure,
      wind_speed: weatherData.wind.speed,
      description: weatherData.weather[0].description,
      units,
      timestamp: new Date().toISOString(),
      source: 'openweathermap'
    }
  } catch (error) {
    console.error('Error fetching weather by coordinates:', error)
    throw error
  }
}

// 格式化天气信息为文本
export function formatWeatherText(data: any): string {
  const unitSymbol = data.units === 'metric' ? '°C' : '°F'
  const windUnit = data.units === 'metric' ? 'm/s' : 'mph'
  
  let text = `🌤️ Current weather in ${data.location}:\n\n`
  
  text += `🌡️ Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n`
  
  if (data.temp_min && data.temp_max) {
    text += `📈 Range: ${data.temp_min}${unitSymbol} - ${data.temp_max}${unitSymbol}\n`
  }
  
  text += `💧 Humidity: ${data.humidity}%\n`
  text += `🌀 Pressure: ${data.pressure} hPa\n`
  text += `💨 Wind: ${data.wind_speed} ${windUnit}`
  
  if (data.wind_direction_text) {
    text += ` (${data.wind_direction_text})`
  }
  
  text += `\n`
  
  if (data.visibility) {
    text += `👁️ Visibility: ${data.visibility} km\n`
  }
  
  if (data.cloudiness) {
    text += `☁️ Cloudiness: ${data.cloudiness}%\n`
  }
  
  text += `🌈 Conditions: ${data.description_zh || data.description}\n`
  
  if (data.sunrise) {
    text += `🌅 Sunrise: ${new Date(data.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}\n`
  }
  
  if (data.sunset) {
    text += `🌇 Sunset: ${new Date(data.sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}\n`
  }
  
  text += `🕐 Updated: ${new Date(data.timestamp).toLocaleString()}\n`
  text += `📡 Source: ${data.source}`
  
  return text
}

// 模拟天气数据（当API未配置时使用）
export const mockWeatherData: Record<string, any> = {
  'Beijing, China': {
    location: 'Beijing, China',
    temperature: 15,
    feels_like: 14,
    humidity: 45,
    pressure: 1013,
    wind_speed: 12,
    wind_direction: 180,
    description: 'Partly cloudy',
    icon: '02d',
    units: 'metric',
    timestamp: new Date().toISOString()
  },
  'New York, US': {
    location: 'New York, US',
    temperature: 68,
    feels_like: 67,
    humidity: 65,
    pressure: 1015,
    wind_speed: 8,
    wind_direction: 270,
    description: 'Sunny',
    icon: '01d',
    units: 'imperial',
    timestamp: new Date().toISOString()
  }
}

// 获取天气数据（带降级到模拟数据）
export async function getWeatherDataWithFallback(location: string, units: 'metric' | 'imperial' = 'metric') {
  try {
    if (isWeatherApiConfigured()) {
      return await fetchRealWeatherData(location, units)
    } else {
      // 返回模拟数据
      const mockData = mockWeatherData[location] || mockWeatherData['Beijing, China']
      return {
        ...mockData,
        location,
        units,
        source: 'mock',
        note: 'Using mock data. Configure WEATHER_API_KEY for real data.'
      }
    }
  } catch (error) {
    console.error('Error getting weather data:', error)
    
    // API失败时返回模拟数据
    const mockData = mockWeatherData[location] || mockWeatherData['Beijing, China']
    return {
      ...mockData,
      location,
      units,
      source: 'mock',
      note: `Real API failed: ${error instanceof Error ? error.message : 'Unknown error'}. Using mock data.`
    }
  }
}