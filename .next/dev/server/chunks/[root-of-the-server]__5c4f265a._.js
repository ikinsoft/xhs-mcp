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
"[project]/app/api/weather/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/lib/weatherService.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const location = searchParams.get('location');
        const units = searchParams.get('units') || 'metric';
        // API状态检查
        if (searchParams.get('test') === 'status') {
            const apiStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getApiStatus"])();
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                api_configured: apiStatus.configured,
                provider: apiStatus.provider,
                message: apiStatus.message,
                requires_key: true,
                setup_instructions: apiStatus.setup_instructions
            });
        }
        if (!location) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing required parameter: location',
                example: '/api/weather?location=Beijing,China&units=metric',
                supported_formats: [
                    'City name: Beijing',
                    'City,Country: Beijing,China',
                    'City,State,Country: New York,NY,US'
                ],
                note: 'For best results, use format: "City, Country"'
            }, {
                status: 400
            });
        }
        // 获取天气数据
        const weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWeatherDataWithFallback"])(location, units);
        const formattedText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatWeatherText"])(weatherData);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
        });
    } catch (error) {
        console.error('Weather API error:', error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: errorMessage,
            timestamp: new Date().toISOString(),
            help: [
                'Try using format: "City, Country" (e.g., "Beijing, China")',
                'Check if the location name is correct',
                'Ensure WEATHER_API_KEY is configured in .env file',
                'Wait a moment and try again if rate limited'
            ]
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const { location, units = 'metric', days = 3, lat, lon } = body;
        let weatherData;
        if (lat !== undefined && lon !== undefined) {
            // 通过坐标获取天气
            weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchWeatherByCoordinates"])(lat, lon, units);
        } else if (!location) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing required parameter: location',
                example: {
                    location: 'Beijing, China',
                    units: 'metric'
                }
            }, {
                status: 400
            });
        } else if (body.type === 'forecast') {
            // 获取天气预报
            const apiStatus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getApiStatus"])();
            let forecastData;
            if (apiStatus.configured) {
                forecastData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRealForecastData"])(location, units, days);
            } else {
                // 模拟预报数据
                forecastData = {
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
                        }
                    ].slice(0, days),
                    source: 'mock',
                    note: 'Using mock forecast data. Configure WEATHER_API_KEY for real data.'
                };
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                type: 'forecast',
                parameters: {
                    location,
                    units,
                    days
                },
                data: forecastData,
                timestamp: new Date().toISOString()
            });
        } else {
            // 获取当前天气
            weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getWeatherDataWithFallback"])(location, units);
        }
        const formattedText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$lib$2f$weatherService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatWeatherText"])(weatherData);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            type: 'current',
            parameters: lat !== undefined ? {
                lat,
                lon,
                units
            } : {
                location,
                units
            },
            result: formattedText,
            data: weatherData,
            timestamp: weatherData.timestamp
        });
    } catch (error) {
        console.error('Weather API error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date().toISOString()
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
            'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
            'Access-Control-Max-Age': '86400'
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__5c4f265a._.js.map