/** @type {import('next').NextConfig} */
const nextConfig = {
  // EdgeOne部署需要关闭严格模式的一些特性
  reactStrictMode: false,
  
  // 确保API路由正常工作
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
        ],
      },
    ];
  },
  
  // EdgeOne环境变量
  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'https://your-domain.edgeone.cc',
    WEATHER_API_KEY: process.env.WEATHER_API_KEY || '',
  },
  
  // 输出配置为适合EdgeOne的格式
  output: 'standalone',
  
  // 忽略类型错误以方便部署
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // 禁用ESLint检查
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig