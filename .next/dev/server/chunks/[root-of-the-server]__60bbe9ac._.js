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
"[project]/app/api/mcp/tools/weather.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getForecastForREST",
    ()=>getForecastForREST,
    "getWeatherForREST",
    ()=>getWeatherForREST,
    "handleWeatherTools",
    ()=>handleWeatherTools
]);
// 模拟天气数据 - 用于开发和测试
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
    },
    'Shanghai, China': {
        location: 'Shanghai, China',
        temperature: 18,
        feels_like: 17,
        humidity: 75,
        pressure: 1012,
        wind_speed: 10,
        wind_direction: 120,
        description: 'Clear sky',
        icon: '01d',
        units: 'metric',
        timestamp: new Date().toISOString()
    },
    'London, UK': {
        location: 'London, UK',
        temperature: 10,
        feels_like: 8,
        humidity: 85,
        pressure: 1010,
        wind_speed: 15,
        wind_direction: 220,
        description: 'Light rain',
        icon: '10d',
        units: 'metric',
        timestamp: new Date().toISOString()
    },
    'Tokyo, Japan': {
        location: 'Tokyo, Japan',
        temperature: 20,
        feels_like: 19,
        humidity: 60,
        pressure: 1016,
        wind_speed: 6,
        wind_direction: 90,
        description: 'Cloudy',
        icon: '04d',
        units: 'metric',
        timestamp: new Date().toISOString()
    }
};
// 模拟天气预报数据
const mockForecastData = {
    'Beijing, China': {
        location: 'Beijing, China',
        units: 'metric',
        forecast: [
            {
                date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                temperature: {
                    day: 16,
                    min: 10,
                    max: 18,
                    night: 12,
                    eve: 15,
                    morn: 11
                },
                feels_like: {
                    day: 15,
                    night: 11,
                    eve: 14,
                    morn: 10
                },
                humidity: 50,
                pressure: 1012,
                wind_speed: 10,
                description: 'Sunny',
                icon: '01d'
            },
            {
                date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
                temperature: {
                    day: 14,
                    min: 9,
                    max: 16,
                    night: 11,
                    eve: 13,
                    morn: 10
                },
                feels_like: {
                    day: 13,
                    night: 10,
                    eve: 12,
                    morn: 9
                },
                humidity: 55,
                pressure: 1010,
                wind_speed: 12,
                description: 'Partly cloudy',
                icon: '02d'
            }
        ]
    }
};
// 实际调用 OpenWeatherMap API
async function fetchRealWeather(location, units = 'metric') {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const apiUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        // 首先获取坐标
        const geoResponse = await fetch(`${apiUrl}/weather?q=${encodeURIComponent(location)}&appid=${apiKey}&units=${units}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0'
            }
        });
        if (!geoResponse.ok) {
            throw new Error(`Weather API error: ${geoResponse.status}`);
        }
        const weatherData = await geoResponse.json();
        return {
            location: `${weatherData.name}, ${weatherData.sys.country}`,
            temperature: Math.round(weatherData.main.temp),
            feels_like: Math.round(weatherData.main.feels_like),
            humidity: weatherData.main.humidity,
            pressure: weatherData.main.pressure,
            wind_speed: weatherData.wind.speed,
            wind_direction: weatherData.wind.deg,
            description: weatherData.weather[0].description,
            icon: weatherData.weather[0].icon,
            units,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw new Error(`Failed to fetch weather data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
// 获取天气预报
async function fetchRealForecast(location, units = 'metric', days = 3) {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const apiUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const response = await fetch(`${apiUrl}/forecast?q=${encodeURIComponent(location)}&appid=${apiKey}&units=${units}&cnt=${days * 8}`, {
            headers: {
                'User-Agent': 'Weather-MCP-Server/1.0'
            }
        });
        if (!response.ok) {
            throw new Error(`Forecast API error: ${response.status}`);
        }
        const forecastData = await response.json();
        // 处理预报数据，每天取一个时间点（中午12点）
        const dailyForecasts = forecastData.list.filter((item, index)=>index % 8 === 4) // 每8个数据点取一个（约每天中午）
        .slice(0, Math.min(days, 5)).map((item)=>({
                date: item.dt_txt.split(' ')[0],
                temperature: {
                    day: Math.round(item.main.temp),
                    min: Math.round(item.main.temp_min),
                    max: Math.round(item.main.temp_max),
                    night: Math.round(item.main.temp - 3),
                    eve: Math.round(item.main.temp - 1),
                    morn: Math.round(item.main.temp - 2)
                },
                feels_like: {
                    day: Math.round(item.main.feels_like),
                    night: Math.round(item.main.feels_like - 3),
                    eve: Math.round(item.main.feels_like - 1),
                    morn: Math.round(item.main.feels_like - 2)
                },
                humidity: item.main.humidity,
                pressure: item.main.pressure,
                wind_speed: item.wind.speed,
                description: item.weather[0].description,
                icon: item.weather[0].icon
            }));
        return {
            location: `${forecastData.city.name}, ${forecastData.city.country}`,
            forecast: dailyForecasts,
            units
        };
    } catch (error) {
        console.error('Error fetching forecast:', error);
        throw new Error(`Failed to fetch forecast data: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
async function handleWeatherTools(toolName, args) {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const useRealAPI = apiKey && apiKey !== 'your_openweathermap_api_key';
    try {
        switch(toolName){
            case 'get_current_weather':
                {
                    const { location, units = 'metric' } = args;
                    if (!location) {
                        throw new Error('Location parameter is required');
                    }
                    if ("TURBOPACK compile-time truthy", 1) {
                        const weather = await fetchRealWeather(location, units);
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: `Current weather in ${weather.location}:\n` + `Temperature: ${weather.temperature}°${units === 'metric' ? 'C' : 'F'}\n` + `Feels like: ${weather.feels_like}°${units === 'metric' ? 'C' : 'F'}\n` + `Humidity: ${weather.humidity}%\n` + `Pressure: ${weather.pressure} hPa\n` + `Wind: ${weather.wind_speed} ${units === 'metric' ? 'm/s' : 'mph'} at ${weather.wind_direction}°\n` + `Conditions: ${weather.description}\n` + `Updated: ${new Date(weather.timestamp).toLocaleString()}`
                                }
                            ]
                        };
                    } else //TURBOPACK unreachable
                    ;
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
                    if ("TURBOPACK compile-time truthy", 1) {
                        const forecast = await fetchRealForecast(location, units, days);
                        let forecastText = `${days}-day weather forecast for ${forecast.location}:\n\n`;
                        forecast.forecast.forEach((day, index)=>{
                            forecastText += `Day ${index + 1} (${day.date}):\n`;
                            forecastText += `  Temperature: ${day.temperature.day}°${units === 'metric' ? 'C' : 'F'}\n`;
                            forecastText += `  High: ${day.temperature.max}°${units === 'metric' ? 'C' : 'F'}, Low: ${day.temperature.min}°${units === 'metric' ? 'C' : 'F'}\n`;
                            forecastText += `  Humidity: ${day.humidity}%\n`;
                            forecastText += `  Wind: ${day.wind_speed} ${units === 'metric' ? 'm/s' : 'mph'}\n`;
                            forecastText += `  Conditions: ${day.description}\n\n`;
                        });
                        return {
                            content: [
                                {
                                    type: 'text',
                                    text: forecastText
                                }
                            ]
                        };
                    } else //TURBOPACK unreachable
                    ;
                }
            case 'get_weather_by_coordinates':
                {
                    const { latitude, longitude, units = 'metric' } = args;
                    if (latitude === undefined || longitude === undefined) {
                        throw new Error('Both latitude and longitude parameters are required');
                    }
                    // 模拟坐标数据
                    const mockData = mockWeatherData['Beijing, China'];
                    return {
                        content: [
                            {
                                type: 'text',
                                text: `Weather at coordinates (${latitude}, ${longitude}):\n` + `Temperature: ${mockData.temperature}°${units === 'metric' ? 'C' : 'F'}\n` + `Feels like: ${mockData.feels_like}°${units === 'metric' ? 'C' : 'F'}\n` + `Humidity: ${mockData.humidity}%\n` + `Pressure: ${mockData.pressure} hPa\n` + `Wind: ${mockData.wind_speed} ${units === 'metric' ? 'm/s' : 'mph'} at ${mockData.wind_direction}°\n` + `Conditions: ${mockData.description}\n` + `Note: Coordinates weather uses mock data. Configure WEATHER_API_KEY for real data.`
                            }
                        ]
                    };
                }
            default:
                throw new Error(`Unknown tool: ${toolName}`);
        }
    } catch (error) {
        throw new Error(`Weather tool error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}
async function getWeatherForREST(location, units = 'metric') {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const useRealAPI = apiKey && apiKey !== 'your_openweathermap_api_key';
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            const weather = await fetchRealWeather(location, units);
            return {
                location: weather.location,
                temperature: weather.temperature,
                feels_like: weather.feels_like,
                humidity: weather.humidity,
                pressure: weather.pressure,
                wind_speed: weather.wind_speed,
                wind_direction: weather.wind_direction,
                description: weather.description,
                units: weather.units,
                icon: weather.icon,
                timestamp: weather.timestamp,
                source: 'openweathermap'
            };
        } catch (error) {
            // 如果真实API失败，使用模拟数据
            console.warn('Real API failed, using mock data:', error);
        }
    }
    // 使用模拟数据
    const mockData = mockWeatherData[location] || mockWeatherData['Beijing, China'];
    return {
        location: mockData.location,
        temperature: units === 'metric' ? mockData.temperature : Math.round(mockData.temperature * 9 / 5 + 32),
        feels_like: units === 'metric' ? mockData.feels_like : Math.round(mockData.feels_like * 9 / 5 + 32),
        humidity: mockData.humidity,
        pressure: mockData.pressure,
        wind_speed: units === 'metric' ? mockData.wind_speed : Math.round(mockData.wind_speed * 2.237),
        wind_direction: mockData.wind_direction,
        description: mockData.description,
        units,
        icon: mockData.icon,
        timestamp: new Date().toISOString(),
        source: 'mock'
    };
}
async function getForecastForREST(location, units = 'metric', days = 3) {
    const apiKey = ("TURBOPACK compile-time value", "365645dffb1a9608d052a654256a8f14");
    const useRealAPI = apiKey && apiKey !== 'your_openweathermap_api_key';
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            const forecast = await fetchRealForecast(location, units, days);
            return {
                location: forecast.location,
                forecast: forecast.forecast,
                units: forecast.units,
                source: 'openweathermap'
            };
        } catch (error) {
            console.warn('Real forecast API failed, using mock data:', error);
        }
    }
    // 使用模拟数据
    const mockData = mockForecastData[location] || mockForecastData['Beijing, China'];
    return {
        location: mockData.location,
        forecast: mockData.forecast.slice(0, days).map((day)=>({
                ...day,
                temperature: {
                    ...day.temperature,
                    day: units === 'metric' ? day.temperature.day : Math.round(day.temperature.day * 9 / 5 + 32),
                    min: units === 'metric' ? day.temperature.min : Math.round(day.temperature.min * 9 / 5 + 32),
                    max: units === 'metric' ? day.temperature.max : Math.round(day.temperature.max * 9 / 5 + 32),
                    night: units === 'metric' ? day.temperature.night : Math.round(day.temperature.night * 9 / 5 + 32),
                    eve: units === 'metric' ? day.temperature.eve : Math.round(day.temperature.eve * 9 / 5 + 32),
                    morn: units === 'metric' ? day.temperature.morn : Math.round(day.temperature.morn * 9 / 5 + 32)
                },
                feels_like: {
                    ...day.feels_like,
                    day: units === 'metric' ? day.feels_like.day : Math.round(day.feels_like.day * 9 / 5 + 32),
                    night: units === 'metric' ? day.feels_like.night : Math.round(day.feels_like.night * 9 / 5 + 32),
                    eve: units === 'metric' ? day.feels_like.eve : Math.round(day.feels_like.eve * 9 / 5 + 32),
                    morn: units === 'metric' ? day.feels_like.morn : Math.round(day.feels_like.morn * 9 / 5 + 32)
                },
                wind_speed: units === 'metric' ? day.wind_speed : Math.round(day.wind_speed * 2.237)
            })),
        units,
        source: 'mock'
    };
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

//# sourceMappingURL=%5Broot-of-the-server%5D__60bbe9ac._.js.map