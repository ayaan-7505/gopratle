'use client'

import { useState } from 'react'
import EventForm from '@/components/EventForm'
import RequirementsList from '@/components/RequirementsList'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'create' | 'view'>('create')

  return (
    <main className="main-container">
      <div className="container">
        <h1>Event Requirement Management</h1>

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'create' ? 'active' : ''}`}
            onClick={() => setActiveTab('create')}
          >
            Create Requirement
          </button>
          <button
            className={`tab-button ${activeTab === 'view' ? 'active' : ''}`}
            onClick={() => setActiveTab('view')}
          >
            View Requirements
          </button>
        </div>

        {activeTab === 'create' && <EventForm />}
        {activeTab === 'view' && <RequirementsList />}
      </div>
    </main>
  )
}
