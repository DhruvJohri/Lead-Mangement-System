import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Plus, Search, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'

// Demo data
const demoLeads = [
  {
    id: '1',
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@acme.com',
    company: 'Acme Corp',
    status: 'new' as const,
    source: 'website' as const,
    score: 75,
    lead_value: 5000,
    is_qualified: false
  },
  {
    id: '2',
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@techco.com',
    company: 'TechCo Inc',
    status: 'contacted' as const,
    source: 'google_ads' as const,
    score: 85,
    lead_value: 12000,
    is_qualified: true
  },
  {
    id: '3',
    first_name: 'Mike',
    last_name: 'Johnson',
    email: 'mike@startup.io',
    company: 'StartUp Inc',
    status: 'qualified' as const,
    source: 'referral' as const,
    score: 90,
    lead_value: 25000,
    is_qualified: true
  },
  {
    id: '4',
    first_name: 'Sarah',
    last_name: 'Wilson',
    email: 'sarah@consulting.com',
    company: 'Wilson Consulting',
    status: 'won' as const,
    source: 'facebook_ads' as const,
    score: 95,
    lead_value: 15000,
    is_qualified: true
  },
  {
    id: '5',
    first_name: 'David',
    last_name: 'Brown',
    email: 'david@enterprise.com',
    company: 'Enterprise Solutions',
    status: 'lost' as const,
    source: 'events' as const,
    score: 60,
    lead_value: 8000,
    is_qualified: false
  }
]

const statusColors = {
  new: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  contacted: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  qualified: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  lost: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  won: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
}

const sourceColors = {
  website: 'bg-blue-100 text-blue-700',
  facebook_ads: 'bg-blue-100 text-blue-700',
  google_ads: 'bg-green-100 text-green-700',
  referral: 'bg-purple-100 text-purple-700',
  events: 'bg-orange-100 text-orange-700',
  other: 'bg-gray-100 text-gray-700'
}

export const DemoLeadsTable = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  
  const filteredLeads = demoLeads.filter(lead => {
    const matchesSearch = searchTerm === '' || 
      lead.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.company?.toLowerCase().includes(searchTerm.toLowerCase()) || false)
    
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
    const matchesSource = sourceFilter === 'all' || lead.source === sourceFilter
    
    return matchesSearch && matchesStatus && matchesSource
  })

  return (
    <Card className="bg-gradient-card border-0 shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">Leads Management (Demo)</CardTitle>
          <Button 
            onClick={() => alert('Demo Mode: Connect Supabase to enable full functionality')}
            className="bg-gradient-primary hover:opacity-90 shadow-primary"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Lead
          </Button>
        </div>
        
        {/* Demo Notice */}
        <div className="bg-warning-soft border border-warning/20 rounded-lg p-3">
          <p className="text-sm text-warning-foreground">
            <strong>Demo Mode:</strong> This is a preview of the Lead Management System. 
            Connect Supabase to enable full CRUD functionality, authentication, and data persistence.
          </p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-4 pt-4">
          <div className="flex items-center space-x-2 flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="transition-all duration-200"
            />
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="qualified">Qualified</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
              <SelectItem value="won">Won</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sourceFilter} onValueChange={setSourceFilter}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sources</SelectItem>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="facebook_ads">Facebook Ads</SelectItem>
              <SelectItem value="google_ads">Google Ads</SelectItem>
              <SelectItem value="referral">Referral</SelectItem>
              <SelectItem value="events">Events</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">
                  {lead.first_name} {lead.last_name}
                  {lead.is_qualified && (
                    <Badge variant="secondary" className="ml-2 text-xs bg-success-soft text-success">
                      Qualified
                    </Badge>
                  )}
                </TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.company || '-'}</TableCell>
                <TableCell>
                  <Badge className={statusColors[lead.status]}>
                    {lead.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={sourceColors[lead.source]}>
                    {lead.source.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <span>{lead.score}</span>
                    <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-primary transition-all duration-300"
                        style={{ width: `${lead.score}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {lead.lead_value ? `$${lead.lead_value.toLocaleString()}` : '-'}
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => alert('Demo Mode: Connect Supabase to enable editing')}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => alert('Demo Mode: Connect Supabase to enable deletion')}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Demo Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Showing 1 to {filteredLeads.length} of {filteredLeads.length} results (Demo Data)
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm">Page 1 of 1</span>
            <Button variant="outline" size="sm" disabled>
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}