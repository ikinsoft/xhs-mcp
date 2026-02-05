'use client'

import { useState, useEffect } from 'react'

export default function StatusPage() {
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
    const [tools, setTools] = useState<any[]>([])
    const [serverInfo, setServerInfo] = useState<any>(null)

    useEffect(() => {
        checkServerStatus()
    }, [])

    const checkServerStatus = async () => {
        try {
            const response = await fetch('/api/mcp')
            const data = await response.json()

            if (data.status === 'ok') {
                setStatus('ready')
                setTools(data.tools || [])
                setServerInfo(data.server || {})
            } else {
                setStatus('error')
            }
        } catch (error) {
            console.error('Error checking server status:', error)
            setStatus('error')
        }
    }

    const getWeatherTools = () => [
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
                        enum: ['metric', 'imperial'],
                        description: 'Temperature units: metric for Celsius, imperial for Fahrenheit'
                    }
                },
                required: ['location']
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
                        enum: ['metric', 'imperial'],
                        description: 'Temperature units'
                    },
                    days: {
                        type: 'number',
                        minimum: 1,
                        maximum: 5,
                        description: 'Number of forecast days (1-5)'
                    }
                },
                required: ['location']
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
                        enum: ['metric', 'imperial'],
                        description: 'Temperature units'
                    }
                },
                required: ['latitude', 'longitude']
            }
        }
    ]

    const renderToolCard = (tool: any) => (
        <div key={tool.name} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {tool.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">{tool.description}</p>

            <div className="space-y-3">
                <div>
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Parameters:
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        {Object.entries(tool.inputSchema.properties || {}).map(([key, schema]: [string, any]) => (
                            <div key={key} className="flex justify-between">
                                <span className="font-mono">{key}</span>
                                <span className="text-gray-500">
                                    {schema.required ? 'required' : 'optional'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                    <code className="text-xs bg-gray-100 dark:bg-gray-900 p-2 rounded block overflow-x-auto">
                        {JSON.stringify(tool.inputSchema, null, 2)}
                    </code>
                </div>
            </div>
        </div>
    )

    // 修复：使用转义字符处理嵌套引号
    const curlCommand = `curl -X POST ${typeof window !== 'undefined' ? window.location.origin : 'YOUR_DOMAIN'}/api/mcp -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"tools/list","id":1}'`

    // 修复：Cherry Studio配置模板
    const cherryConfig = `// Add this to your Cherry Studio MCP configuration
{
  "mcpServers": {
    "weather": {
      "url": "${typeof window !== 'undefined' ? window.location.origin : 'YOUR_DOMAIN'}/api/mcp",
      "enabled": true
    }
  }
}`

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        🌤️ Weather MCP Server
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        A Model Context Protocol server for weather information queries, compatible with Cherry Studio,
                        GLM, and DeepSeek models, optimized for Tencent EdgeOne deployment.
                    </p>
                </header>

                {/* Status Card */}
                <div className="mb-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Server Status
                        </h2>
                        <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full mr-2 ${status === 'ready' ? 'bg-green-500 animate-pulse' :
                                    status === 'error' ? 'bg-red-500' : 'bg-yellow-500'
                                }`} />
                            <span className="font-medium capitalize">{status}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                            <h3 className="font-semibold text-gray-700 dark:text-gray-200">Environment</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {process.env.NODE_ENV || 'development'}
                            </p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                            <h3 className="font-semibold text-gray-700 dark:text-gray-200">Platform</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Tencent EdgeOne</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                            <h3 className="font-semibold text-gray-700 dark:text-gray-200">Version</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">1.0.0</p>
                        </div>
                    </div>
                </div>

                {/* Available Tools */}
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                        Available Weather Tools
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {getWeatherTools().map(renderToolCard)}
                    </div>
                </div>

                {/* Connection Instructions */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-10">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        🚀 Connect to Cherry Studio
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                MCP Server URL
                            </h3>
                            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg">
                                <code className="text-blue-600 dark:text-blue-400 break-all">
                                    {typeof window !== 'undefined' ? `${window.location.origin}/api/mcp` : '/api/mcp'}
                                </code>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                For Cherry Studio Configuration
                            </h3>
                            <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                                <pre className="text-sm text-gray-800 dark:text-gray-300 whitespace-pre-wrap">
                                    {cherryConfig}
                                </pre>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                                Quick Test Command
                            </h3>
                            <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg">
                                <code className="text-sm text-gray-800 dark:text-gray-300 break-all">
                                    {curlCommand}
                                </code>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Supported Models */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <h2 className="text-2xl font-bold mb-4">🤖 Supported AI Models</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                            <h3 className="font-bold text-lg mb-2">智谱AI (GLM)</h3>
                            <p className="text-sm opacity-90">Fully compatible with GLM series models</p>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                            <h3 className="font-bold text-lg mb-2">DeepSeek</h3>
                            <p className="text-sm opacity-90">Optimized for DeepSeek models</p>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                            <h3 className="font-bold text-lg mb-2">Other MCP Clients</h3>
                            <p className="text-sm opacity-90">Compatible with any MCP-compatible client</p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="text-gray-600 dark:text-gray-400 text-sm">
                            <p>Deployed on Tencent EdgeOne • Weather data from OpenWeatherMap</p>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <button
                                onClick={checkServerStatus}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Refresh Status
                            </button>
                        </div>
                    </div>

                    {/* 在 StatusPage.tsx 的 footer 部分添加 */}
                    <div className="mt-4 flex space-x-4">
                        <a
                            href="/api/weather?location=Beijing,China&units=metric"
                            target="_blank"
                            className="text-blue-600 hover:text-blue-800 underline"
                        >
                            Test REST API (Beijing)
                        </a>
                        <span className="text-gray-400">|</span>
                        <a
                            href="/test"
                            className="text-blue-600 hover:text-blue-800 underline"
                        >
                            Go to Tester Page
                        </a>
                    </div>
                </footer>
            </div>
        </div>
    )
}