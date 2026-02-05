module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/lib/weatherService.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchRealForecastData",
    ()=>fetchRealForecastData,
    "fetchRealWeatherData",
    ()=>fetchRealWeatherData,
    "fetchWeatherByCoordinates",
    ()=>fetchWeatherByCoordinates,
    "formatWeatherText",
    ()=>formatWeatherText,
    "getApiStatus",
    ()=>getApiStatus,
    "getWeatherDataWithFallback",
    ()=>getWeatherDataWithFallback,
    "isWeatherApiConfigured",
    ()=>isWeatherApiConfigured,
    "mockWeatherData",
    ()=>mockWeatherData
]);
// 天气服务模块 - 独立于API路由
// 配置
const WEATHER_API_KEY = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';
function isWeatherApiConfigured() {
    return !!(WEATHER_API_KEY && WEATHER_API_KEY !== 'your_openweathermap_api_key');
}
function getApiStatus() {
    const configured = isWeatherApiConfigured();
    return {
        configured,
        message: ("TURBOPACK compile-time truthy", 1) ? 'API is configured' : "TURBOPACK unreachable",
        provider: 'OpenWeatherMap',
        free_tier_limit: '1000 calls/day',
        setup_instructions: ("TURBOPACK compile-time truthy", 1) ? null : "TURBOPACK unreachable"
    };
}
async function fetchRealWeatherData(location, units = 'metric') {
    if (!isWeatherApiConfigured()) //TURBOPACK unreachable
    ;
    try {
        console.log(`Fetching weather data for: ${location}, units: ${units}`);
        const response = await fetch(`${WEATHER_API_URL}/weather?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0',
                'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`OpenWeatherMap API error (${response.status}):`, errorText);
            switch(response.status){
                case 401:
                    throw new Error('Invalid API key. Please check your WEATHER_API_KEY configuration.');
                case 404:
                    throw new Error(`Location not found: ${location}. Please check the location name.`);
                case 429:
                    throw new Error('API rate limit exceeded. Please try again later.');
                default:
                    throw new Error(`Weather API error: ${response.status} - ${errorText.slice(0, 100)}`);
            }
        }
        const weatherData = await response.json();
        // 计算风向描述
        const windDirection = (deg)=>{
            const directions = [
                'N',
                'NE',
                'E',
                'SE',
                'S',
                'SW',
                'W',
                'NW'
            ];
            const index = Math.round(deg / 45) % 8;
            return directions[index];
        };
        // 获取天气图标URL
        const getIconUrl = (iconCode)=>{
            return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        };
        // 获取天气描述（中文）
        const getWeatherDescription = (main, description)=>{
            const descriptions = {
                'Clear': {
                    en: 'Clear sky',
                    zh: '晴天'
                },
                'Clouds': {
                    en: 'Cloudy',
                    zh: '多云'
                },
                'Rain': {
                    en: 'Rainy',
                    zh: '雨天'
                },
                'Snow': {
                    en: 'Snowy',
                    zh: '雪天'
                },
                'Thunderstorm': {
                    en: 'Thunderstorm',
                    zh: '雷暴'
                },
                'Drizzle': {
                    en: 'Drizzle',
                    zh: '毛毛雨'
                },
                'Mist': {
                    en: 'Misty',
                    zh: '薄雾'
                },
                'Smoke': {
                    en: 'Smoky',
                    zh: '烟雾'
                },
                'Haze': {
                    en: 'Hazy',
                    zh: '雾霾'
                },
                'Fog': {
                    en: 'Foggy',
                    zh: '浓雾'
                }
            };
            return descriptions[main] || {
                en: description,
                zh: description
            };
        };
        const weatherDesc = getWeatherDescription(weatherData.weather[0].main, weatherData.weather[0].description);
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
        };
    } catch (error) {
        console.error('Error fetching real weather data:', error);
        if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
            throw new Error('Weather service timeout. Please try again later.');
        }
        throw error;
    }
}
async function fetchRealForecastData(location, units = 'metric', days = 3) {
    if (!isWeatherApiConfigured()) //TURBOPACK unreachable
    ;
    try {
        const response = await fetch(`${WEATHER_API_URL}/forecast?q=${encodeURIComponent(location)}&appid=${WEATHER_API_KEY}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0',
                'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) {
            throw new Error(`Forecast API error: ${response.status}`);
        }
        const forecastData = await response.json();
        // 处理预报数据，按天分组
        const dailyForecasts = {};
        forecastData.list.forEach((item)=>{
            const date = item.dt_txt.split(' ')[0];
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
                };
            }
            dailyForecasts[date].temperatures.push(item.main.temp);
            dailyForecasts[date].feels_like.push(item.main.feels_like);
            dailyForecasts[date].humidity.push(item.main.humidity);
            dailyForecasts[date].pressure.push(item.main.pressure);
            dailyForecasts[date].wind_speed.push(item.wind.speed);
            dailyForecasts[date].descriptions.push(item.weather[0].description);
            dailyForecasts[date].icons.push(item.weather[0].icon);
        });
        // 计算每天的统计值
        const forecast = Object.values(dailyForecasts).slice(0, Math.min(days, 5)).map((day)=>{
            const avgTemp = Math.round(day.temperatures.reduce((a, b)=>a + b, 0) / day.temperatures.length);
            const minTemp = Math.round(Math.min(...day.temperatures));
            const maxTemp = Math.round(Math.max(...day.temperatures));
            // 选择最常见的天气描述
            const descriptionCount = {};
            day.descriptions.forEach((desc)=>{
                descriptionCount[desc] = (descriptionCount[desc] || 0) + 1;
            });
            const mostCommonDesc = Object.entries(descriptionCount).sort((a, b)=>b[1] - a[1])[0][0];
            // 选择中午时段的图标
            const icon = day.icons[Math.min(4, day.icons.length - 1)];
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
                feels_like: Math.round(day.feels_like.reduce((a, b)=>a + b, 0) / day.feels_like.length),
                humidity: Math.round(day.humidity.reduce((a, b)=>a + b, 0) / day.humidity.length),
                pressure: Math.round(day.pressure.reduce((a, b)=>a + b, 0) / day.pressure.length),
                wind_speed: Math.round(day.wind_speed.reduce((a, b)=>a + b, 0) / day.wind_speed.length * 10) / 10,
                description: mostCommonDesc,
                icon: icon,
                icon_url: `https://openweathermap.org/img/wn/${icon}@2x.png`
            };
        });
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
        };
    } catch (error) {
        console.error('Error fetching forecast data:', error);
        throw error;
    }
}
async function fetchWeatherByCoordinates(lat, lon, units = 'metric') {
    if (!isWeatherApiConfigured()) //TURBOPACK unreachable
    ;
    try {
        const response = await fetch(`${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0'
            },
            signal: AbortSignal.timeout(10000)
        });
        if (!response.ok) {
            throw new Error(`Weather API error: ${response.status}`);
        }
        const weatherData = await response.json();
        return {
            location: `${weatherData.name}, ${weatherData.sys.country}`,
            coordinates: {
                lat,
                lon
            },
            temperature: Math.round(weatherData.main.temp),
            feels_like: Math.round(weatherData.main.feels_like),
            humidity: weatherData.main.humidity,
            pressure: weatherData.main.pressure,
            wind_speed: weatherData.wind.speed,
            description: weatherData.weather[0].description,
            units,
            timestamp: new Date().toISOString(),
            source: 'openweathermap'
        };
    } catch (error) {
        console.error('Error fetching weather by coordinates:', error);
        throw error;
    }
}
function formatWeatherText(data) {
    const unitSymbol = data.units === 'metric' ? '°C' : '°F';
    const windUnit = data.units === 'metric' ? 'm/s' : 'mph';
    let text = `🌤️ Current weather in ${data.location}:\n\n`;
    text += `🌡️ Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n`;
    if (data.temp_min && data.temp_max) {
        text += `📈 Range: ${data.temp_min}${unitSymbol} - ${data.temp_max}${unitSymbol}\n`;
    }
    text += `💧 Humidity: ${data.humidity}%\n`;
    text += `🌀 Pressure: ${data.pressure} hPa\n`;
    text += `💨 Wind: ${data.wind_speed} ${windUnit}`;
    if (data.wind_direction_text) {
        text += ` (${data.wind_direction_text})`;
    }
    text += `\n`;
    if (data.visibility) {
        text += `👁️ Visibility: ${data.visibility} km\n`;
    }
    if (data.cloudiness) {
        text += `☁️ Cloudiness: ${data.cloudiness}%\n`;
    }
    text += `🌈 Conditions: ${data.description_zh || data.description}\n`;
    if (data.sunrise) {
        text += `🌅 Sunrise: ${new Date(data.sunrise).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        })}\n`;
    }
    if (data.sunset) {
        text += `🌇 Sunset: ${new Date(data.sunset).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        })}\n`;
    }
    text += `🕐 Updated: ${new Date(data.timestamp).toLocaleString()}\n`;
    text += `📡 Source: ${data.source}`;
    return text;
}
const mockWeatherData = {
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
};
async function getWeatherDataWithFallback(location, units = 'metric') {
    try {
        if (isWeatherApiConfigured()) {
            return await fetchRealWeatherData(location, units);
        } else //TURBOPACK unreachable
        ;
    } catch (error) {
        console.error('Error getting weather data:', error);
        // API失败时返回模拟数据
        const mockData = mockWeatherData[location] || mockWeatherData['Beijing, China'];
        return {
            ...mockData,
            location,
            units,
            source: 'mock',
            note: `Real API failed: ${error instanceof Error ? error.message : 'Unknown error'}. Using mock data.`
        };
    }
}
}),
"[project]/app/api/mcp/tools/weather.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleWeatherTools",
    ()=>handleWeatherTools
]);
// 使用共享的天气服务模块
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/weatherService.ts [app-route] (ecmascript)");
;
// 格式化天气文本为MCP格式
function formatWeatherForMCP(data) {
    const unitSymbol = data.units === 'metric' ? '°C' : '°F';
    const windUnit = data.units === 'metric' ? 'm/s' : 'mph';
    let text = `Current weather in ${data.location}:\n`;
    text += `• Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n`;
    text += `• Humidity: ${data.humidity}%\n`;
    text += `• Pressure: ${data.pressure} hPa\n`;
    text += `• Wind: ${data.wind_speed} ${windUnit}`;
    if (data.wind_direction_text) {
        text += ` (${data.wind_direction_text})`;
    }
    text += `\n`;
    text += `• Conditions: ${data.description_zh || data.description}\n`;
    text += `• Updated: ${new Date(data.timestamp).toLocaleString()}\n`;
    text += `• Source: ${data.source}`;
    if (data.note) {
        text += `\n\nNote: ${data.note}`;
    }
    return text;
}
async function handleWeatherTools(toolName, args) {
    try {
        const apiStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getApiStatus"])();
        switch(toolName){
            case 'get_current_weather':
                {
                    const { location, units = 'metric' } = args;
                    if (!location) {
                        throw new Error('Location parameter is required');
                    }
                    const weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWeatherDataWithFallback"])(location, units);
                    const text = formatWeatherForMCP(weatherData);
                    return {
                        content: [
                            {
                                type: 'text',
                                text: text
                            }
                        ]
                    };
                }
            case 'get_weather_forecast':
                {
                    const { location, units = 'metric', days = 3 } = args;
                    if (!location) {
                        throw new Error('Location parameter is required');
                    }
                    if (days < 1 || days > 5) {
                        throw new Error('Days parameter must be between 1 and 5');
                    }
                    let forecastData;
                    let forecastText;
                    if (apiStatus.configured) {
                        // 使用真实API
                        forecastData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRealForecastData"])(location, units, days);
                        const unitSymbol = units === 'metric' ? '°C' : '°F';
                        const windUnit = units === 'metric' ? 'm/s' : 'mph';
                        forecastText = `🗓️ ${days}-day weather forecast for ${forecastData.location}:\n\n`;
                        forecastData.forecast.forEach((day, index)=>{
                            const date = new Date(day.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                            });
                            forecastText += `📅 ${date}:\n`;
                            forecastText += `   🌡️ Temperature: ${day.temperature.average}${unitSymbol} (High: ${day.temperature.max}${unitSymbol}, Low: ${day.temperature.min}${unitSymbol})\n`;
                            forecastText += `   👁️ Feels like: ${day.feels_like}${unitSymbol}\n`;
                            forecastText += `   💧 Humidity: ${day.humidity}%\n`;
                            forecastText += `   💨 Wind: ${day.wind_speed} ${windUnit}\n`;
                            forecastText += `   🌤️ Conditions: ${day.description}\n\n`;
                        });
                        forecastText += `📍 Location: ${forecastData.location}\n`;
                        forecastText += `🕐 Forecast generated: ${new Date(forecastData.timestamp).toLocaleString()}\n`;
                        forecastText += `📡 Source: ${forecastData.source}`;
                    } else {
                        // 使用模拟预报数据
                        const mockForecast = {
                            location,
                            units,
                            forecast: [
                                {
                                    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                                    temperature: {
                                        average: 16,
                                        min: 10,
                                        max: 18
                                    },
                                    feels_like: 15,
                                    humidity: 50,
                                    pressure: 1012,
                                    wind_speed: 10,
                                    description: 'Sunny'
                                },
                                {
                                    date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                                    temperature: {
                                        average: 14,
                                        min: 9,
                                        max: 16
                                    },
                                    feels_like: 13,
                                    humidity: 55,
                                    pressure: 1010,
                                    wind_speed: 12,
                                    description: 'Partly cloudy'
                                }
                            ].slice(0, days)
                        };
                        const unitSymbol = units === 'metric' ? '°C' : '°F';
                        const windUnit = units === 'metric' ? 'm/s' : 'mph';
                        forecastText = `🗓️ ${days}-day weather forecast for ${mockForecast.location} (mock data):\n\n`;
                        mockForecast.forecast.forEach((day, index)=>{
                            const date = new Date(day.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                            });
                            forecastText += `📅 ${date}:\n`;
                            forecastText += `   🌡️ Temperature: ${day.temperature.average}${unitSymbol} (High: ${day.temperature.max}${unitSymbol}, Low: ${day.temperature.min}${unitSymbol})\n`;
                            forecastText += `   👁️ Feels like: ${day.feels_like}${unitSymbol}\n`;
                            forecastText += `   💧 Humidity: ${day.humidity}%\n`;
                            forecastText += `   💨 Wind: ${day.wind_speed} ${windUnit}\n`;
                            forecastText += `   🌤️ Conditions: ${day.description}\n\n`;
                        });
                        forecastText += `📍 Location: ${mockForecast.location}\n`;
                        forecastText += `🕐 Forecast generated: ${new Date().toLocaleString()}\n`;
                        forecastText += `📡 Source: mock\n`;
                        forecastText += `⚠️ Note: Using mock forecast data. Configure WEATHER_API_KEY for real forecast data.`;
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: forecastText
                            }
                        ]
                    };
                }
            case 'get_weather_by_coordinates':
                {
                    const { latitude, longitude, units = 'metric' } = args;
                    if (latitude === undefined || longitude === undefined) {
                        throw new Error('Both latitude and longitude parameters are required');
                    }
                    let weatherData;
                    let text;
                    if (apiStatus.configured) {
                        // 使用真实API
                        weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchWeatherByCoordinates"])(latitude, longitude, units);
                        text = `📍 Weather at coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}):\n\n`;
                        text += formatWeatherForMCP(weatherData);
                    } else {
                        // 使用模拟数据
                        const mockData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWeatherDataWithFallback"])('Beijing, China', units);
                        text = `📍 Weather at coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}):\n\n`;
                        text += formatWeatherForMCP({
                            ...mockData,
                            location: `Coordinates (${latitude}, ${longitude})`,
                            note: 'Using mock data. Configure WEATHER_API_KEY for real coordinate-based weather.'
                        });
                    }
                    return {
                        content: [
                            {
                                type: 'text',
                                text: text
                            }
                        ]
                    };
                }
            default:
                throw new Error(`Unknown tool: ${toolName}`);
        }
    } catch (error) {
        console.error(`Weather tool error (${toolName}):`, error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return {
            content: [
                {
                    type: 'text',
                    text: `❌ Error fetching weather data: ${errorMessage}\n\n` + `💡 Tips:\n` + `• Check if location name is correct\n` + `• Try format: "City, Country"\n` + `• Ensure API key is configured\n` + `• Try again in a moment if rate limited`
                }
            ]
        };
    }
}
}),
"[project]/app/api/mcp/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "OPTIONS",
    ()=>OPTIONS,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$mcp$2f$tools$2f$weather$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/mcp/tools/weather.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const { jsonrpc, method, params, id } = body;
        // 验证 JSON-RPC 版本
        if (jsonrpc !== '2.0') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                jsonrpc: '2.0',
                error: {
                    code: -32600,
                    message: 'Invalid Request: jsonrpc version must be 2.0'
                },
                id: id || null
            });
        }
        let result;
        // 处理不同的 MCP 方法
        switch(method){
            case 'initialize':
                result = {
                    protocolVersion: '2024-11-05',
                    capabilities: {
                        tools: {},
                        resources: {},
                        roots: {}
                    },
                    serverInfo: {
                        name: process.env.MCP_SERVER_NAME || 'Weather MCP Server',
                        version: process.env.MCP_SERVER_VERSION || '1.0.0'
                    }
                };
                break;
            case 'tools/list':
                result = {
                    tools: [
                        {
                            name: 'get_current_weather',
                            description: 'Get current weather information for a location',
                            inputSchema: {
                                type: 'object',
                                properties: {
                                    location: {
                                        type: 'string',
                                        description: 'The city and country, e.g., "Beijing, China" or "New York, US"'
                                    },
                                    units: {
                                        type: 'string',
                                        enum: [
                                            'metric',
                                            'imperial'
                                        ],
                                        description: 'Temperature units: metric for Celsius, imperial for Fahrenheit'
                                    }
                                },
                                required: [
                                    'location'
                                ]
                            }
                        },
                        {
                            name: 'get_weather_forecast',
                            description: 'Get weather forecast for the next 5 days',
                            inputSchema: {
                                type: 'object',
                                properties: {
                                    location: {
                                        type: 'string',
                                        description: 'The city and country, e.g., "Shanghai, China" or "London, UK"'
                                    },
                                    units: {
                                        type: 'string',
                                        enum: [
                                            'metric',
                                            'imperial'
                                        ],
                                        description: 'Temperature units'
                                    },
                                    days: {
                                        type: 'number',
                                        minimum: 1,
                                        maximum: 5,
                                        description: 'Number of forecast days (1-5)'
                                    }
                                },
                                required: [
                                    'location'
                                ]
                            }
                        },
                        {
                            name: 'get_weather_by_coordinates',
                            description: 'Get weather information using latitude and longitude coordinates',
                            inputSchema: {
                                type: 'object',
                                properties: {
                                    latitude: {
                                        type: 'number',
                                        description: 'Latitude coordinate'
                                    },
                                    longitude: {
                                        type: 'number',
                                        description: 'Longitude coordinate'
                                    },
                                    units: {
                                        type: 'string',
                                        enum: [
                                            'metric',
                                            'imperial'
                                        ],
                                        description: 'Temperature units'
                                    }
                                },
                                required: [
                                    'latitude',
                                    'longitude'
                                ]
                            }
                        }
                    ]
                };
                break;
            case 'tools/call':
                const { name, arguments: toolArgs } = params;
                result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$mcp$2f$tools$2f$weather$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleWeatherTools"])(name, toolArgs);
                break;
            case 'ping':
                result = {
                    status: 'ok'
                };
                break;
            default:
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    jsonrpc: '2.0',
                    error: {
                        code: -32601,
                        message: `Method not found: ${method}`
                    },
                    id
                });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            jsonrpc: '2.0',
            result,
            id
        });
    } catch (error) {
        console.error('MCP Server Error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            jsonrpc: '2.0',
            error: {
                code: -32603,
                message: 'Internal error',
                data: error instanceof Error ? error.message : String(error)
            },
            id: null
        });
    }
}
async function GET(request) {
    try {
        const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
        const isConfigured = !!apiKey && apiKey !== 'your_openweathermap_api_key';
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            status: 'ok',
            server: {
                name: process.env.MCP_SERVER_NAME || 'Weather MCP Server',
                version: process.env.MCP_SERVER_VERSION || '1.0.0',
                description: process.env.MCP_SERVER_DESCRIPTION || 'Weather information query MCP server for Cherry Studio',
                environment: ("TURBOPACK compile-time value", "development") || 'development',
                edgeone: process.env.EDGEONE_DEPLOYMENT === 'true'
            },
            tools: [
                {
                    name: 'get_current_weather',
                    description: 'Get current weather information for a location',
                    status: ("TURBOPACK compile-time truthy", 1) ? 'ready' : "TURBOPACK unreachable"
                },
                {
                    name: 'get_weather_forecast',
                    description: 'Get weather forecast for the next 5 days',
                    status: ("TURBOPACK compile-time truthy", 1) ? 'ready' : "TURBOPACK unreachable"
                },
                {
                    name: 'get_weather_by_coordinates',
                    description: 'Get weather information using latitude and longitude coordinates',
                    status: ("TURBOPACK compile-time truthy", 1) ? 'ready' : "TURBOPACK unreachable"
                }
            ],
            configuration: {
                weather_api_configured: isConfigured,
                edgeone_deployment: process.env.EDGEONE_DEPLOYMENT === 'true',
                mcp_endpoint: '/api/mcp'
            },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            status: 'error',
            error: error instanceof Error ? error.message : 'Unknown error'
        }, {
            status: 500
        });
    }
}
async function OPTIONS(request) {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](null, {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            'Access-Control-Max-Age': '86400'
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__eb1c7da0._.js.map