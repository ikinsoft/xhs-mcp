'use client'

import { useState } from 'react'

export default function TestPage() {
  const [location, setLocation] = useState('Beijing, China')
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric')
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testAPI = async (endpoint: 'weather' | 'mcp') => {
    setLoading(true)
    setError(null)
    
    try {
      let url: string
      let method: 'GET' | 'POST' = 'GET'
      let body: any = null
      
      if (endpoint === 'weather') {
        // REST API
        url = `/api/weather?location=${encodeURIComponent(location)}&units=${units}`
      } else {
        // MCP API
        url = '/api/mcp'
        method = 'POST'
        body = JSON.stringify({
          jsonrpc: '2.0',
          method: 'tools/call',
          id: Date.now(),
          params: {
            name: 'get_current_weather',
            arguments: {
              location,
              units
            }
          }
        })
      }

      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json'
        }
      }

      if (body) {
        options.body = body
      }

      const res = await fetch(url, options)
      const data = await res.json()
      
      // 根据端点类型处理响应
      if (endpoint === 'mcp') {
        // MCP API返回格式：{ jsonrpc: "2.0", result: { content: [...] }, id: ... }
        if (data.error) {
          throw new Error(data.error.message || 'MCP API error')
        }
        
        // 提取MCP格式的内容
        const mcpResponse = {
          ...data,
          extracted_text: data.result?.content?.[0]?.text || 'No text content found',
          formatted_response: {
            method: body ? JSON.parse(body).method : 'N/A',
            arguments: body ? JSON.parse(body).params?.arguments : {},
            response_type: 'MCP JSON-RPC'
          }
        }
        setResponse(mcpResponse)
      } else {
        // REST API返回格式
        setResponse(data)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      setResponse(null)
    } finally {
      setLoading(false)
    }
  }

  const testForecast = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const body = JSON.stringify({
        jsonrpc: '2.0',
        method: 'tools/call',
        id: Date.now(),
        params: {
          name: 'get_weather_forecast',
          arguments: {
            location,
            units,
            days: 3
          }
        }
      })

      const res = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body
      })
      
      const data = await res.json()
      
      if (data.error) {
        throw new Error(data.error.message || 'MCP API error')
      }
      
      const mcpResponse = {
        ...data,
        extracted_text: data.result?.content?.[0]?.text || 'No text content found',
        formatted_response: {
          method: 'tools/call',
          arguments: { location, units, days: 3 },
          tool: 'get_weather_forecast',
          response_type: 'MCP JSON-RPC'
        }
      }
      setResponse(mcpResponse)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      setResponse(null)
    } finally {
      setLoading(false)
    }
  }

  const clearResponse = () => {
    setResponse(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🌤️ Weather API Tester</h1>
        <p className="text-gray-600 mb-6">Test both REST and MCP API endpoints for your weather server</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：配置面板 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Test Configuration</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Beijing, China or New York, US"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Try: Beijing, China | New York, US | London, UK | Tokyo, Japan
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Units
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="metric"
                        checked={units === 'metric'}
                        onChange={() => setUnits('metric')}
                        className="mr-2"
                      />
                      <span>Metric (°C, m/s)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="imperial"
                        checked={units === 'imperial'}
                        onChange={() => setUnits('imperial')}
                        className="mr-2"
                      />
                      <span>Imperial (°F, mph)</span>
                    </label>
                  </div>
                </div>
                
                <div className="pt-4 space-y-3">
                  <button
                    onClick={() => testAPI('weather')}
                    disabled={loading}
                    className="w-full px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 mr-2 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Testing...
                      </>
                    ) : (
                      'Test REST API (GET /api/weather)'
                    )}
                  </button>
                  
                  <button
                    onClick={() => testAPI('mcp')}
                    disabled={loading}
                    className="w-full px-4 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Test MCP API - Current Weather
                  </button>
                  
                  <button
                    onClick={testForecast}
                    disabled={loading}
                    className="w-full px-4 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Test MCP API - Forecast
                  </button>
                  
                  <button
                    onClick={clearResponse}
                    className="w-full px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Clear Results
                  </button>
                </div>
              </div>
            </div>

            {/* API端点信息 */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">📡 API Endpoints</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-700 mb-1">REST API</h4>
                  <div className="space-y-1">
                    <code className="text-xs bg-gray-100 p-2 rounded block">
                      GET /api/weather?location=Beijing&units=metric
                    </code>
                    <code className="text-xs bg-gray-100 p-2 rounded block">
                      POST /api/weather
                    </code>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-1">MCP API</h4>
                  <div className="space-y-1">
                    <code className="text-xs bg-gray-100 p-2 rounded block">
                      POST /api/mcp
                    </code>
                    <p className="text-xs text-gray-600">
                      JSON-RPC 2.0 protocol for AI assistants
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-700 mb-1">💡 Quick Test</h4>
                  <div className="text-sm">
                    <a 
                      href={`/api/weather?location=${encodeURIComponent('Beijing, China')}&units=metric`}
                      target="_blank"
                      className="text-blue-600 hover:text-blue-800 block mb-1"
                    >
                      ↗️ Test REST API (Beijing)
                    </a>
                    <a 
                      href="/"
                      className="text-blue-600 hover:text-blue-800 block"
                    >
                      ↗️ Back to Status Page
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：结果面板 */}
          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {response ? (
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">API Response</h2>
                    <p className="text-sm text-gray-600">
                      {new Date(response.timestamp || Date.now()).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    response.formatted_response?.response_type === 'MCP JSON-RPC' 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {response.formatted_response?.response_type === 'MCP JSON-RPC' ? 'MCP API' : 'REST API'}
                    {response.formatted_response?.tool ? ` - ${response.formatted_response.tool}` : ''}
                  </span>
                </div>
                
                <div className="p-6">
                  {/* 天气信息展示 */}
                  {(response.extracted_text || response.formatted_text) && (
                    <div className="mb-6">
                      <h3 className="font-medium text-gray-800 mb-2">🌤️ Weather Information</h3>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <pre className="text-gray-700 whitespace-pre-wrap font-mono text-sm">
                          {response.extracted_text || response.formatted_text}
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* 原始JSON响应 */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-800">📄 Raw JSON Response</h3>
                      <button
                        onClick={() => navigator.clipboard.writeText(JSON.stringify(response, null, 2))}
                        className="text-xs text-gray-500 hover:text-gray-700"
                      >
                        Copy JSON
                      </button>
                    </div>
                    <div className="relative">
                      <pre className="text-xs bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto max-h-96">
                        {JSON.stringify(response, null, 2)}
                      </pre>
                    </div>
                  </div>
                  
                  {/* 响应统计 */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-medium text-gray-800 mb-3">📊 Response Details</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Status</div>
                        <div className="font-medium text-green-600">{response.success !== false ? 'Success' : 'Error'}</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Source</div>
                        <div className="font-medium">{response.source || 'unknown'}</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Location</div>
                        <div className="font-medium truncate">{response.location || response.formatted_response?.arguments?.location || 'N/A'}</div>
                      </div>
                      <div className="bg-gray-50 p-3 rounded">
                        <div className="text-xs text-gray-500">Response Size</div>
                        <div className="font-medium">{JSON.stringify(response).length} bytes</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Test Results Yet</h3>
                <p className="text-gray-600 mb-6">
                  Configure your test parameters and click a button above to test the API endpoints.
                </p>
                <div className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm">Results will appear here after testing</span>
                </div>
              </div>
            )}

            {/* 使用说明 */}
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-medium text-blue-800 mb-2">ℹ️ How to Use</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong>REST API</strong>: Standard HTTP API for web/mobile apps</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong>MCP API</strong>: JSON-RPC protocol for AI assistants (Cherry Studio, etc.)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong>Test both</strong> to see the different response formats</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span><strong>Configure WEATHER_API_KEY</strong> in .env for real weather data</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <footer className="mt-8 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>Weather MCP Server • Test Interface • Compatible with Cherry Studio, GLM, and DeepSeek</p>
          <p className="mt-1">
            <a href="/" className="text-blue-600 hover:text-blue-800">← Back to Status Page</a>
          </p>
        </footer>
      </div>
    </div>
  )
}