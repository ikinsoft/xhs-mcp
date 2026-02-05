// 使用共享的天气服务模块
import { 
  fetchRealWeatherData, 
  fetchRealForecastData, 
  fetchWeatherByCoordinates,
  getWeatherDataWithFallback,
  formatWeatherText,
  getApiStatus 
} from '../../../lib/weatherService'

// 格式化天气文本为MCP格式
function formatWeatherForMCP(data: any): string {
  const unitSymbol = data.units === 'metric' ? '°C' : '°F'
  const windUnit = data.units === 'metric' ? 'm/s' : 'mph'
  
  let text = `Current weather in ${data.location}:\n`
  text += `• Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n`
  text += `• Humidity: ${data.humidity}%\n`
  text += `• Pressure: ${data.pressure} hPa\n`
  text += `• Wind: ${data.wind_speed} ${windUnit}`
  
  if (data.wind_direction_text) {
    text += ` (${data.wind_direction_text})`
  }
  
  text += `\n`
  text += `• Conditions: ${data.description_zh || data.description}\n`
  text += `• Updated: ${new Date(data.timestamp).toLocaleString()}\n`
  text += `• Source: ${data.source}`
  
  if (data.note) {
    text += `\n\nNote: ${data.note}`
  }
  
  return text
}

// MCP工具处理函数
export async function handleWeatherTools(toolName: string, args: any) {
  try {
    const apiStatus = getApiStatus()
    
    switch (toolName) {
      case 'get_current_weather': {
        const { location, units = 'metric' } = args
        
        if (!location) {
          throw new Error('Location parameter is required')
        }

        const weatherData = await getWeatherDataWithFallback(location, units)
        const text = formatWeatherForMCP(weatherData)

        return {
          content: [
            {
              type: 'text',
              text: text
            }
          ]
        }
      }

      case 'get_weather_forecast': {
        const { location, units = 'metric', days = 3 } = args
        
        if (!location) {
          throw new Error('Location parameter is required')
        }

        if (days < 1 || days > 5) {
          throw new Error('Days parameter must be between 1 and 5')
        }

        let forecastData
        let forecastText
        
        if (apiStatus.configured) {
          // 使用真实API
          forecastData = await fetchRealForecastData(location, units, days)
          
          const unitSymbol = units === 'metric' ? '°C' : '°F'
          const windUnit = units === 'metric' ? 'm/s' : 'mph'
          
          forecastText = `🗓️ ${days}-day weather forecast for ${forecastData.location}:\n\n`
          
          forecastData.forecast.forEach((day: any, index: number) => {
            const date = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
            
            forecastText += `📅 ${date}:\n`
            forecastText += `   🌡️ Temperature: ${day.temperature.average}${unitSymbol} (High: ${day.temperature.max}${unitSymbol}, Low: ${day.temperature.min}${unitSymbol})\n`
            forecastText += `   👁️ Feels like: ${day.feels_like}${unitSymbol}\n`
            forecastText += `   💧 Humidity: ${day.humidity}%\n`
            forecastText += `   💨 Wind: ${day.wind_speed} ${windUnit}\n`
            forecastText += `   🌤️ Conditions: ${day.description}\n\n`
          })

          forecastText += `📍 Location: ${forecastData.location}\n`
          forecastText += `🕐 Forecast generated: ${new Date(forecastData.timestamp).toLocaleString()}\n`
          forecastText += `📡 Source: ${forecastData.source}`
        } else {
          // 使用模拟预报数据
          const mockForecast = {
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
              },
              {
                date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                temperature: { average: 14, min: 9, max: 16 },
                feels_like: 13,
                humidity: 55,
                pressure: 1010,
                wind_speed: 12,
                description: 'Partly cloudy'
              }
            ].slice(0, days)
          }
          
          const unitSymbol = units === 'metric' ? '°C' : '°F'
          const windUnit = units === 'metric' ? 'm/s' : 'mph'
          
          forecastText = `🗓️ ${days}-day weather forecast for ${mockForecast.location} (mock data):\n\n`
          
          mockForecast.forecast.forEach((day: any, index: number) => {
            const date = new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
            
            forecastText += `📅 ${date}:\n`
            forecastText += `   🌡️ Temperature: ${day.temperature.average}${unitSymbol} (High: ${day.temperature.max}${unitSymbol}, Low: ${day.temperature.min}${unitSymbol})\n`
            forecastText += `   👁️ Feels like: ${day.feels_like}${unitSymbol}\n`
            forecastText += `   💧 Humidity: ${day.humidity}%\n`
            forecastText += `   💨 Wind: ${day.wind_speed} ${windUnit}\n`
            forecastText += `   🌤️ Conditions: ${day.description}\n\n`
          })

          forecastText += `📍 Location: ${mockForecast.location}\n`
          forecastText += `🕐 Forecast generated: ${new Date().toLocaleString()}\n`
          forecastText += `📡 Source: mock\n`
          forecastText += `⚠️ Note: Using mock forecast data. Configure WEATHER_API_KEY for real forecast data.`
        }

        return {
          content: [
            {
              type: 'text',
              text: forecastText
            }
          ]
        }
      }

      case 'get_weather_by_coordinates': {
        const { latitude, longitude, units = 'metric' } = args
        
        if (latitude === undefined || longitude === undefined) {
          throw new Error('Both latitude and longitude parameters are required')
        }

        let weatherData
        let text
        
        if (apiStatus.configured) {
          // 使用真实API
          weatherData = await fetchWeatherByCoordinates(latitude, longitude, units)
          text = `📍 Weather at coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}):\n\n`
          text += formatWeatherForMCP(weatherData)
        } else {
          // 使用模拟数据
          const mockData = await getWeatherDataWithFallback('Beijing, China', units)
          text = `📍 Weather at coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}):\n\n`
          text += formatWeatherForMCP({
            ...mockData,
            location: `Coordinates (${latitude}, ${longitude})`,
            note: 'Using mock data. Configure WEATHER_API_KEY for real coordinate-based weather.'
          })
        }

        return {
          content: [
            {
              type: 'text',
              text: text
            }
          ]
        }
      }

      default:
        throw new Error(`Unknown tool: ${toolName}`)
    }
  } catch (error) {
    console.error(`Weather tool error (${toolName}):`, error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return {
      content: [
        {
          type: 'text',
          text: `❌ Error fetching weather data: ${errorMessage}\n\n` +
                `💡 Tips:\n` +
                `• Check if location name is correct\n` +
                `• Try format: "City, Country"\n` +
                `• Ensure API key is configured\n` +
                `• Try again in a moment if rate limited`
        }
      ]
    }
  }
}