import { NextRequest, NextResponse } from 'next/server'
import { handleWeatherTools } from './tools/weather'

// MCP JSON-RPC 协议处理
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { jsonrpc, method, params, id } = body

    // 验证 JSON-RPC 版本
    if (jsonrpc !== '2.0') {
      return NextResponse.json({
        jsonrpc: '2.0',
        error: {
          code: -32600,
          message: 'Invalid Request: jsonrpc version must be 2.0'
        },
        id: id || null
      })
    }

    let result: any

    // 处理不同的 MCP 方法
    switch (method) {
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
        }
        break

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
        }
        break

      case 'tools/call':
        const { name, arguments: toolArgs } = params
        result = await handleWeatherTools(name, toolArgs)
        break

      case 'ping':
        result = { status: 'ok' }
        break

      default:
        return NextResponse.json({
          jsonrpc: '2.0',
          error: {
            code: -32601,
            message: `Method not found: ${method}`
          },
          id
        })
    }

    return NextResponse.json({
      jsonrpc: '2.0',
      result,
      id
    })

  } catch (error) {
    console.error('MCP Server Error:', error)
    
    return NextResponse.json({
      jsonrpc: '2.0',
      error: {
        code: -32603,
        message: 'Internal error',
        data: error instanceof Error ? error.message : String(error)
      },
      id: null
    })
  }
}

// GET 请求用于健康检查和状态
export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.WEATHER_API_KEY
    const isConfigured = !!apiKey && apiKey !== 'your_openweathermap_api_key'
    
    return NextResponse.json({
      status: 'ok',
      server: {
        name: process.env.MCP_SERVER_NAME || 'Weather MCP Server',
        version: process.env.MCP_SERVER_VERSION || '1.0.0',
        description: process.env.MCP_SERVER_DESCRIPTION || 'Weather information query MCP server for Cherry Studio',
        environment: process.env.NODE_ENV || 'development',
        edgeone: process.env.EDGEONE_DEPLOYMENT === 'true'
      },
      tools: [
        {
          name: 'get_current_weather',
          description: 'Get current weather information for a location',
          status: isConfigured ? 'ready' : 'needs_api_key'
        },
        {
          name: 'get_weather_forecast',
          description: 'Get weather forecast for the next 5 days',
          status: isConfigured ? 'ready' : 'needs_api_key'
        },
        {
          name: 'get_weather_by_coordinates',
          description: 'Get weather information using latitude and longitude coordinates',
          status: isConfigured ? 'ready' : 'needs_api_key'
        }
      ],
      configuration: {
        weather_api_configured: isConfigured,
        edgeone_deployment: process.env.EDGEONE_DEPLOYMENT === 'true',
        mcp_endpoint: '/api/mcp'
      },
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return NextResponse.json({
      status: 'error',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

// OPTIONS 请求用于 CORS 预检
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    }
  })
}