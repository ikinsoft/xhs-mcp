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
;
// 增强的天气数据获取函数
async function fetchRealWeatherData(location, units = 'metric') {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const apiUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        console.log(`Fetching weather data for: ${location}, units: ${units}`);
        // 首先尝试直接调用天气API
        const response = await fetch(`${apiUrl}/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0',
                'Accept': 'application/json'
            },
            // 添加超时设置
            signal: AbortSignal.timeout(10000) // 10秒超时
        });
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`OpenWeatherMap API error (${response.status}):`, errorText);
            // 根据状态码返回更友好的错误信息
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
            visibility: weatherData.visibility / 1000,
            cloudiness: weatherData.clouds.all,
            sunrise: new Date(weatherData.sys.sunrise * 1000).toISOString(),
            sunset: new Date(weatherData.sys.sunset * 1000).toISOString(),
            units,
            timestamp: new Date().toISOString(),
            source: 'openweathermap',
            raw_data: weatherData // 保留原始数据供调试
        };
    } catch (error) {
        console.error('Error fetching real weather data:', error);
        // 如果是网络错误或超时
        if (error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError')) {
            throw new Error('Weather service timeout. Please try again later.');
        }
        throw error;
    }
}
// 获取天气预报数据
async function fetchRealForecastData(location, units = 'metric', days = 3) {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const apiUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        // 获取5天预报（每3小时一次，共40个数据点）
        const response = await fetch(`${apiUrl}/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0',
                'Accept': 'application/json'
            },
            signal: AbortSignal.timeout(15000) // 15秒超时
        });
        if (!response.ok) {
            throw new Error(`Forecast API error: ${response.status}`);
        }
        const forecastData = await response.json();
        // 处理预报数据，按天分组
        const dailyForecasts = {};
        forecastData.list.forEach((item)=>{
            const date = item.dt_txt.split(' ')[0];
            const hour = parseInt(item.dt_txt.split(' ')[1].split(':')[0]);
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
            // 选择最常见的天气描述作为当天描述
            const descriptionCount = {};
            day.descriptions.forEach((desc)=>{
                descriptionCount[desc] = (descriptionCount[desc] || 0) + 1;
            });
            const mostCommonDesc = Object.entries(descriptionCount).sort((a, b)=>b[1] - a[1])[0][0];
            // 选择中午时段的图标（索引4，约12:00）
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
                    night: Math.round(day.temperatures[0] || avgTemp) // 00:00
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
// 通过坐标获取天气
async function fetchWeatherByCoordinates(lat, lon, units = 'metric') {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const apiUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const response = await fetch(`${apiUrl}/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${units}`, {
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
// 格式化天气信息为文本
function formatWeatherText(data) {
    const unitSymbol = data.units === 'metric' ? '°C' : '°F';
    const windUnit = data.units === 'metric' ? 'm/s' : 'mph';
    return `🌤️ Current weather in ${data.location}:\n\n` + `🌡️ Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n` + `📈 Range: ${data.temp_min || 'N/A'}${unitSymbol} - ${data.temp_max || 'N/A'}${unitSymbol}\n` + `💧 Humidity: ${data.humidity}%\n` + `🌀 Pressure: ${data.pressure} hPa\n` + `💨 Wind: ${data.wind_speed} ${windUnit} ${data.wind_direction_text ? `(${data.wind_direction_text})` : ''}\n` + `👁️ Visibility: ${data.visibility || 'N/A'} km\n` + `☁️ Cloudiness: ${data.cloudiness || 'N/A'}%\n` + `🌈 Conditions: ${data.description_zh || data.description}\n` + `🌅 Sunrise: ${data.sunrise ? new Date(data.sunrise).toLocaleTimeString() : 'N/A'}\n` + `🌇 Sunset: ${data.sunset ? new Date(data.sunset).toLocaleTimeString() : 'N/A'}\n` + `🕐 Updated: ${new Date(data.timestamp).toLocaleString()}\n` + `📡 Source: ${data.source}`;
}
async function GET(request) {
    try {
        const searchParams = request.nextUrl.searchParams;
        // 如果是状态检查请求
        if (searchParams.get('test') === 'status') {
            const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
            const isConfigured = !!(apiKey && apiKey !== 'your_openweathermap_api_key');
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                api_configured: isConfigured,
                provider: 'OpenWeatherMap',
                requires_key: true,
                configuration_status: ("TURBOPACK compile-time truthy", 1) ? '✅ Configured' : "TURBOPACK unreachable",
                help_url: 'https://openweathermap.org/api'
            });
        }
        const location = searchParams.get('location');
        const units = searchParams.get('units') || 'metric';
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
        // 获取真实的天气数据
        const weatherData = await fetchRealWeatherData(location, units);
        const formattedText = formatWeatherText(weatherData);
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
            api_usage: {
                provider: 'OpenWeatherMap',
                rate_limit: '1000 calls/day (free tier)',
                terms: 'https://openweathermap.org/terms'
            }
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
            ],
            troubleshooting: {
                check_api_key: 'Make sure WEATHER_API_KEY is set in .env file',
                format_examples: [
                    'Beijing, China',
                    'New York, US',
                    'London, UK',
                    'Tokyo, Japan'
                ],
                contact_support: 'If problem persists, check OpenWeatherMap status'
            }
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
            weatherData = await fetchWeatherByCoordinates(lat, lon, units);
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
            const forecastData = await fetchRealForecastData(location, units, days);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                type: 'forecast',
                parameters: {
                    location,
                    units,
                    days
                },
                data: forecastData,
                timestamp: forecastData.timestamp
            });
        } else {
            // 获取当前天气
            weatherData = await fetchRealWeatherData(location, units);
        }
        const formattedText = formatWeatherText(weatherData);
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
"[project]/app/api/mcp/tools/weather.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "handleWeatherTools",
    ()=>handleWeatherTools
]);
// 使用真实的API调用函数
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$weather$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/weather/route.ts [app-route] (ecmascript)");
;
// 格式化天气文本
function formatWeatherForMCP(data) {
    const unitSymbol = data.units === 'metric' ? '°C' : '°F';
    const windUnit = data.units === 'metric' ? 'm/s' : 'mph';
    return `Current weather in ${data.location}:\n` + `• Temperature: ${data.temperature}${unitSymbol} (Feels like: ${data.feels_like}${unitSymbol})\n` + `• Humidity: ${data.humidity}%\n` + `• Pressure: ${data.pressure} hPa\n` + `• Wind: ${data.wind_speed} ${windUnit} ${data.wind_direction_text ? `(${data.wind_direction_text})` : ''}\n` + `• Conditions: ${data.description_zh || data.description}\n` + `• Updated: ${new Date(data.timestamp).toLocaleString()}\n` + `• Source: ${data.source}`;
}
async function handleWeatherTools(toolName, args) {
    try {
        switch(toolName){
            case 'get_current_weather':
                {
                    const { location, units = 'metric' } = args;
                    if (!location) {
                        throw new Error('Location parameter is required');
                    }
                    const weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$weather$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRealWeatherData"])(location, units);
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
                    const forecastData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$weather$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchRealForecastData"])(location, units, days);
                    const unitSymbol = units === 'metric' ? '°C' : '°F';
                    const windUnit = units === 'metric' ? 'm/s' : 'mph';
                    let forecastText = `🗓️ ${days}-day weather forecast for ${forecastData.location}:\n\n`;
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
                    const weatherData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$weather$2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchWeatherByCoordinates"])(latitude, longitude, units);
                    const text = `📍 Weather at coordinates (${latitude.toFixed(4)}, ${longitude.toFixed(4)}):\n\n` + formatWeatherForMCP(weatherData);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__4cae4922._.js.map