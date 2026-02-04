import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Settings</h1>
        <p className="text-muted-foreground">Configure application preferences and server connection.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Server Configuration</CardTitle>
          <CardDescription>Connection details for the local XAMPP server.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="server-ip">Server IP Address</Label>
            <Input id="server-ip" defaultValue="192.168.10.168" className="font-mono" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="db-name">Database Name</Label>
            <Input id="db-name" defaultValue="tunisscan_ocr_db" className="font-mono" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="api-port">API Port</Label>
            <Input id="api-port" defaultValue="8080" className="font-mono" />
          </div>
          <div className="flex items-center space-x-2 pt-2">
             <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-sm text-green-600 font-medium">Connected to Server</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>OCR Preferences</CardTitle>
          <CardDescription>Adjust scanning parameters.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-Deskew</Label>
              <p className="text-sm text-muted-foreground">Automatically straighten scanned images</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Confidence Threshold</Label>
              <p className="text-sm text-muted-foreground">Minimum score to auto-validate (0.0 - 1.0)</p>
            </div>
            <Input className="w-20 font-mono text-right" defaultValue="0.85" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
