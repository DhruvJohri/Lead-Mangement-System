import { useState } from 'react'
import { DashboardHeader } from '@/components/layout/DashboardHeader'
import { LeadsTable } from '@/components/leads/LeadsTable'
import { LeadForm } from '@/components/leads/LeadForm'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Lead } from '@/lib/supabase'

const Dashboard = () => {
  const [showLeadForm, setShowLeadForm] = useState(false)
  const [editingLead, setEditingLead] = useState<Lead | undefined>()

  const handleCreateLead = () => {
    setEditingLead(undefined)
    setShowLeadForm(true)
  }

  const handleEditLead = (lead: Lead) => {
    setEditingLead(lead)
    setShowLeadForm(true)
  }

  const handleCloseForm = () => {
    setShowLeadForm(false)
    setEditingLead(undefined)
  }

  const handleFormSubmit = () => {
    setShowLeadForm(false)
    setEditingLead(undefined)
    // The LeadsTable component will automatically refresh
  }

  return (
    <div className="min-h-screen bg-gradient-soft">
      <DashboardHeader />
      
      <main className="p-6">
        <div className="max-w-7xl mx-auto">
          <LeadsTable 
            onCreateLead={handleCreateLead}
            onEditLead={handleEditLead}
          />
        </div>
      </main>

      <Dialog open={showLeadForm} onOpenChange={setShowLeadForm}>
        <DialogContent className="p-0 border-0 bg-transparent shadow-none max-w-2xl">
          <LeadForm
            lead={editingLead}
            onClose={handleCloseForm}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Dashboard