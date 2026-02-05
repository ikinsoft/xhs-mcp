import StatusPage from './components/StatusPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Weather MCP Server Status',
  description: 'Check the status of your Weather MCP Server',
}

export default function Home() {
  return <StatusPage />
}