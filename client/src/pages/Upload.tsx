import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, FileText, Check, Loader2, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const startScan = () => {
    if (!file) return;
    setIsScanning(true);
    setProgress(0);

    // Simulate OCR Process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    setTimeout(() => {
      setIsScanning(false);
      toast({
        title: "Scan Complete",
        description: "Document processed successfully. Redirecting to validation...",
      });
      setLocation("/documents/DOC-NEW-SCAN"); 
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">New Document Scan</h1>
        <p className="text-muted-foreground">Upload checks, drafts, or invoices for OCR processing.</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Upload Zone */}
        <div className="md:col-span-3">
          <Card className={`h-full border-2 border-dashed transition-all ${file ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
            <CardContent 
              className="flex flex-col items-center justify-center h-[400px] p-8 text-center cursor-pointer"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileChange} 
                accept="image/*,.pdf"
              />
              
              <AnimatePresence mode="wait">
                {!file ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    key="empty"
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mb-4">
                      <UploadCloud className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium">Drag & Drop or Click to Upload</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Supports JPG, PNG, PDF. Max file size 10MB.
                      <br />
                      Optimized for Tunisian checks and invoices.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key="file"
                    className="flex flex-col items-center gap-4 w-full"
                  >
                    {isScanning ? (
                      <div className="w-full relative h-[250px] bg-black/5 rounded-lg overflow-hidden flex items-center justify-center mb-4">
                        <motion.div 
                          className="absolute inset-0 bg-primary/20 h-1 w-full z-10"
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                         <img 
                          src={URL.createObjectURL(file)} 
                          alt="Preview" 
                          className="h-full object-contain opacity-50 blur-sm"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
                          <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
                          <p className="text-lg font-bold text-primary">Processing OCR... {progress}%</p>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-[250px] bg-black/5 rounded-lg overflow-hidden mb-4 relative group">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt="Preview" 
                          className="h-full w-full object-contain"
                        />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button variant="secondary" size="sm" onClick={(e) => { e.stopPropagation(); setFile(null); }}>
                              <RefreshCw className="mr-2 h-4 w-4" /> Change File
                            </Button>
                         </div>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 text-primary font-medium">
                      <FileText className="h-5 w-5" />
                      {file.name}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </div>

        {/* Instructions / Actions */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scan Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Document Type</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option>Auto-Detect</option>
                  <option>Tunisian Check</option>
                  <option>Bank Draft (Traite)</option>
                  <option>Invoice (Facture)</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Enhancement</label>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="enhance" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                  <label htmlFor="enhance" className="text-sm text-muted-foreground">Auto-deskew & Binarization</label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button 
            size="lg" 
            className="w-full text-lg h-14" 
            onClick={startScan}
            disabled={!file || isScanning}
          >
            {isScanning ? 'Scanning...' : 'Start Extraction'}
          </Button>
          
          <div className="text-xs text-muted-foreground text-center">
            <p>Data is processed locally on secure server 192.168.10.168</p>
          </div>
        </div>
      </div>
    </div>
  );
}
