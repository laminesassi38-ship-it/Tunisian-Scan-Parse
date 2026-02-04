import { useParams, Link } from "wouter";
import { mockDocuments } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Check, X, Save, Printer, ZoomIn, ZoomOut } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function DocumentDetail() {
  const { id } = useParams();
  
  // Mock finding the doc, or use a default one if new
  const doc = id === "DOC-NEW-SCAN" 
    ? { ...mockDocuments[0], id: "DOC-NEW-SCAN", status: "Pending", confidence: 0.75 } 
    : mockDocuments.find(d => d.id === id) || mockDocuments[0];

  const [zoom, setZoom] = useState(1);
  const [formData, setFormData] = useState({ ...doc });

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5));

  return (
    <div className="space-y-6 h-[calc(100vh-100px)] flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/documents">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-serif font-bold text-primary flex items-center gap-2">
              {doc.reference}
              <Badge variant="outline" className="ml-2 text-sm font-sans font-normal">
                {doc.type}
              </Badge>
            </h1>
            <p className="text-sm text-muted-foreground">Confidence Score: <span className={doc.confidence > 0.9 ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>{(doc.confidence * 100).toFixed(0)}%</span></p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
           <Button variant="default" className="bg-green-600 hover:bg-green-700 text-white">
            <Check className="mr-2 h-4 w-4" /> Validate & Save
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Left Column: Image Viewer */}
        <Card className="flex flex-col overflow-hidden h-full border-primary/20 bg-muted/30">
          <div className="p-2 border-b bg-background flex justify-between items-center shrink-0">
            <span className="text-xs font-medium text-muted-foreground">Original Scan</span>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomOut}><ZoomOut className="h-4 w-4" /></Button>
              <span className="text-xs w-12 text-center">{(zoom * 100).toFixed(0)}%</span>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleZoomIn}><ZoomIn className="h-4 w-4" /></Button>
            </div>
          </div>
          <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-gray-100/50">
             <div 
               style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease-out', transformOrigin: 'top center' }}
               className="shadow-xl"
             >
               <img 
                 src={doc.imageUrl} 
                 alt="Document Scan" 
                 className="max-w-full h-auto object-contain rounded-sm"
               />
               
               {/* Mock OCR Overlays */}
               {doc.type === 'Check' && (
                  <>
                     <div className="absolute top-[30%] right-[10%] w-[25%] h-[10%] border-2 border-primary/50 bg-primary/10 mix-blend-multiply" title="Amount" />
                     <div className="absolute bottom-[10%] left-[10%] w-[60%] h-[10%] border-2 border-primary/50 bg-primary/10 mix-blend-multiply" title="MICR Line" />
                  </>
               )}
             </div>
          </div>
        </Card>

        {/* Right Column: Data Form */}
        <Card className="flex flex-col h-full overflow-hidden">
          <CardHeader className="py-4 border-b bg-muted/10 shrink-0">
            <CardTitle className="text-lg">Extracted Data</CardTitle>
            <CardDescription>Verify and correct OCR results.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                 <Label>Amount</Label>
                 <div className="relative">
                   <Input 
                      value={formData.amount} 
                      className="font-mono text-lg font-bold text-primary pl-8"
                      onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                   />
                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">DT</span>
                 </div>
              </div>
              <div className="space-y-2">
                 <Label>Currency</Label>
                 <Input value={formData.currency} readOnly className="bg-muted" />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Document Reference (Numéro)</Label>
                <Input value={formData.reference} className="font-mono" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formData.uploadDate.split('T')[0]} />
                </div>
                 <div className="space-y-2">
                  <Label>Place (Lieu)</Label>
                  <Input defaultValue="Tunis" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Issuer (Tireur)</Label>
                <Input value={formData.issuer} />
              </div>

              <div className="space-y-2">
                <Label>Recipient (Bénéficiaire)</Label>
                <Input value={formData.recipient} />
              </div>
              
              <div className="space-y-2">
                <Label>MICR / Rib (If applicable)</Label>
                <Input defaultValue="001 202 123456789012 55" className="font-mono text-sm tracking-wider" />
              </div>
            </div>
            
            <div className="pt-4 flex gap-3">
               <Button variant="outline" className="flex-1 text-destructive hover:text-destructive border-destructive/20 hover:bg-destructive/10">
                 <X className="mr-2 h-4 w-4" /> Reject
               </Button>
               <Button variant="secondary" className="flex-1">
                 <Save className="mr-2 h-4 w-4" /> Save as Draft
               </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
