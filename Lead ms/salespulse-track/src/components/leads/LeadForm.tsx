import { useState, useEffect } from 'react'
import { supabase, Lead } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'

interface LeadFormProps {
  lead?: Lead
  onClose: () => void
  onSubmit: () => void
}

export const LeadForm: React.FC<LeadFormProps> = ({ lead, onClose, onSubmit }) => {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState<{
    first_name: string
    last_name: string
    email: string
    phone: string
    company: string
    city: string
    state: string
    source: 'website' | 'facebook_ads' | 'google_ads' | 'referral' | 'events' | 'other'
    status: 'new' | 'contacted' | 'qualified' | 'lost' | 'won'
    score: number
    lead_value: string
    is_qualified: boolean
  }>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    city: '',
    state: '',
    source: 'website',
    status: 'new',
    score: 0,
    lead_value: '',
    is_qualified: false,
  })

  useEffect(() => {
    if (lead) {
      setFormData({
        first_name: lead.first_name,
        last_name: lead.last_name,
        email: lead.email,
        phone: lead.phone || '',
        company: lead.company || '',
        city: lead.city || '',
        state: lead.state || '',
        source: lead.source,
        status: lead.status,
        score: lead.score,
        lead_value: lead.lead_value?.toString() || '',
        is_qualified: lead.is_qualified,
      })
    }
  }, [lead])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const leadData = {
        ...formData,
        lead_value: formData.lead_value ? parseFloat(formData.lead_value) : null,
        phone: formData.phone || null,
        company: formData.company || null,
        city: formData.city || null,
        state: formData.state || null,
      }

      if (lead) {
        // Update existing lead
        const { error } = await supabase
          .from('leads')
          .update(leadData)
          .eq('id', lead.id)
        
        if (error) throw error
        
        toast({
          title: "Success",
          description: "Lead updated successfully",
        })
      } else {
        // Create new lead
        const { error } = await supabase
          .from('leads')
          .insert([leadData])
        
        if (error) throw error
        
        toast({
          title: "Success",
          description: "Lead created successfully",
        })
      }

      onSubmit()
    } catch (error: any) {
      console.error('Error saving lead:', error)
      toast({
        title: "Error",
        description: error.message || "Failed to save lead",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl bg-gradient-card border-0 shadow-elevated">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          {lead ? 'Edit Lead' : 'Create New Lead'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name *</Label>
              <Input
                id="first_name"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                required
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name *</Label>
              <Input
                id="last_name"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                required
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
          </div>

          {/* Company and Location */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
          </div>

          {/* Source and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Source</Label>
              <Select 
                value={formData.source} 
                onValueChange={(value: 'website' | 'facebook_ads' | 'google_ads' | 'referral' | 'events' | 'other') => 
                  setFormData({ ...formData, source: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="facebook_ads">Facebook Ads</SelectItem>
                  <SelectItem value="google_ads">Google Ads</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="events">Events</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value: 'new' | 'contacted' | 'qualified' | 'lost' | 'won') => 
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="lost">Lost</SelectItem>
                  <SelectItem value="won">Won</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Score and Value */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="score">Score (0-100)</Label>
              <Input
                id="score"
                type="number"
                min="0"
                max="100"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: parseInt(e.target.value) || 0 })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lead_value">Lead Value ($)</Label>
              <Input
                id="lead_value"
                type="number"
                min="0"
                step="0.01"
                value={formData.lead_value}
                onChange={(e) => setFormData({ ...formData, lead_value: e.target.value })}
                className="transition-all duration-200 focus:shadow-primary"
              />
            </div>
          </div>

          {/* Qualified Toggle */}
          <div className="flex items-center space-x-2">
            <Switch
              id="is_qualified"
              checked={formData.is_qualified}
              onCheckedChange={(checked) => setFormData({ ...formData, is_qualified: checked })}
            />
            <Label htmlFor="is_qualified">Mark as Qualified</Label>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
              className="bg-gradient-primary hover:opacity-90 shadow-primary"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                lead ? 'Update Lead' : 'Create Lead'
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}