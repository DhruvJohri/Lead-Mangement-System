import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DemoLeadsTable } from "@/components/demo/DemoLeadsTable"
import { AlertTriangle, Database, Key, Globe, Eye } from "lucide-react"
import { useState } from "react"

export const SetupInstructions = () => {
  const [showDemo, setShowDemo] = useState(false)

  if (showDemo) {
    return (
      <div className="min-h-screen bg-gradient-soft p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Lead Management System - Demo
            </h1>
            <Button
              onClick={() => setShowDemo(false)}
              variant="outline"
            >
              Back to Setup
            </Button>
          </div>
          <DemoLeadsTable />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-soft flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        <Card className="bg-gradient-card border-0 shadow-elevated">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6 text-warning" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Setup Required
            </CardTitle>
            <CardDescription>
              To use this Lead Management System, you need to configure Supabase
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Database className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">1. Database</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Create a Supabase project and run the SQL schema from SUPABASE_SETUP.md
                  </p>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Key className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">2. Environment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Add your Supabase URL and API key to the .env file
                  </p>
                </CardContent>
              </Card>

              <Card className="border">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">3. Deploy</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Deploy to Vercel, Netlify, or your preferred hosting platform
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Current Status:</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-red-600 border-red-200">
                  Supabase Not Connected
                </Badge>
                <Badge variant="outline" className="text-yellow-600 border-yellow-200">
                  Environment Variables Missing
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <Button
                onClick={() => setShowDemo(true)}
                className="bg-gradient-primary hover:opacity-90 shadow-primary"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Demo Interface
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>
                <strong>Note:</strong> This is a demo of the Lead Management System UI. 
                For full functionality including authentication and data persistence, 
                please follow the setup instructions in the SUPABASE_SETUP.md file.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}