export interface Document {
  id: string;
  type: 'Check' | 'Draft' | 'Invoice';
  status: 'Pending' | 'Processing' | 'Validated' | 'Rejected';
  uploadDate: string;
  amount: number;
  currency: string;
  issuer: string;
  recipient: string;
  reference: string;
  imageUrl: string;
  confidence: number;
}

export const mockDocuments: Document[] = [
  {
    id: "DOC-2024-001",
    type: "Check",
    status: "Validated",
    uploadDate: "2024-02-04T10:30:00",
    amount: 1250.000,
    currency: "TND",
    issuer: "Société Tunisienne de Banque",
    recipient: "Entreprise Alpha SARL",
    reference: "CHK-78945612",
    imageUrl: "/images/check-sample.png",
    confidence: 0.98
  },
  {
    id: "DOC-2024-002",
    type: "Invoice",
    status: "Pending",
    uploadDate: "2024-02-04T11:15:00",
    amount: 4500.750,
    currency: "TND",
    issuer: "Fournisseur Beta",
    recipient: "My Company",
    reference: "INV-2024/056",
    imageUrl: "/images/invoice-sample.png",
    confidence: 0.85
  },
  {
    id: "DOC-2024-003",
    type: "Draft",
    status: "Processing",
    uploadDate: "2024-02-04T11:45:00",
    amount: 8900.000,
    currency: "TND",
    issuer: "Partenaire Delta",
    recipient: "My Company",
    reference: "DRFT-112233",
    imageUrl: "/images/check-sample.png",
    confidence: 0.92
  },
  {
    id: "DOC-2024-004",
    type: "Check",
    status: "Rejected",
    uploadDate: "2024-02-03T09:20:00",
    amount: 0.000,
    currency: "TND",
    issuer: "Unknown",
    recipient: "Unknown",
    reference: "CHK-000000",
    imageUrl: "/images/check-sample.png",
    confidence: 0.45
  },
  {
    id: "DOC-2024-005",
    type: "Invoice",
    status: "Validated",
    uploadDate: "2024-02-01T14:00:00",
    amount: 230.500,
    currency: "TND",
    issuer: "Tunisie Telecom",
    recipient: "My Company",
    reference: "FAC-998877",
    imageUrl: "/images/invoice-sample.png",
    confidence: 0.99
  }
];
