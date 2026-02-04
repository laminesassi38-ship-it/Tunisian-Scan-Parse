import { mockDocuments } from "@/lib/mockData";
import { Link } from "wouter";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Eye, MoreHorizontal, Download } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { useState, useMemo } from "react";

export default function DocumentList() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        doc.reference.toLowerCase().includes(searchLower) ||
        doc.issuer.toLowerCase().includes(searchLower) ||
        doc.recipient.toLowerCase().includes(searchLower) ||
        doc.amount.toString().includes(searchLower) ||
        doc.type.toLowerCase().includes(searchLower)
      );
    });
  }, [searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">Documents</h1>
          <p className="text-muted-foreground">Manage and validate scanned financial records.</p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export CSV
           </Button>
           <Link href="/upload">
            <Button>+ New Scan</Button>
           </Link>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by reference, issuer, or amount..." 
            className="pl-9 bg-background"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Issuer / Recipient</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDocuments.length > 0 ? (
              filteredDocuments.map((doc) => (
                <TableRow key={doc.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-mono text-xs text-muted-foreground">{doc.id}</TableCell>
                  <TableCell className="font-medium">{doc.reference}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-background">{doc.type}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(doc.uploadDate), "dd MMM yyyy")}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{doc.issuer}</span>
                      <span className="text-xs text-muted-foreground">to {doc.recipient}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono font-medium">
                    {doc.amount.toLocaleString('fr-TN', { style: 'currency', currency: 'TND' })}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        doc.status === 'Validated' ? 'bg-green-100 text-green-800 hover:bg-green-200 border-green-200' :
                        doc.status === 'Pending' ? 'bg-amber-100 text-amber-800 hover:bg-amber-200 border-amber-200' :
                        doc.status === 'Rejected' ? 'bg-red-100 text-red-800 hover:bg-red-200 border-red-200' :
                        'bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200'
                      }
                    >
                      {doc.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                           <Link href={`/documents/${doc.id}`} className="flex items-center cursor-pointer">
                             <Eye className="mr-2 h-4 w-4" /> View Details
                           </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Download PDF</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No documents found matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
