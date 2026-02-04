import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockDocuments } from "@/lib/mockData";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { FileCheck, FileClock, AlertCircle, TrendingUp, CheckCircle, Clock, FileText } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const stats = {
    total: mockDocuments.length,
    validated: mockDocuments.filter(d => d.status === 'Validated').length,
    pending: mockDocuments.filter(d => d.status === 'Pending').length,
    rejected: mockDocuments.filter(d => d.status === 'Rejected').length,
    totalAmount: mockDocuments.reduce((acc, curr) => acc + curr.amount, 0)
  };

  const chartData = [
    { name: 'Validated', value: stats.validated, color: 'hsl(142 71% 45%)' },
    { name: 'Pending', value: stats.pending, color: 'hsl(35 90% 50%)' },
    { name: 'Rejected', value: stats.rejected, color: 'hsl(0 84% 60%)' },
  ];

  const recentDocs = [...mockDocuments].sort((a, b) => 
    new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
  ).slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Real-time status of your financial document processing.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-elevate transition-all border-l-4 border-l-primary">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAmount.toLocaleString('fr-TN', { style: 'currency', currency: 'TND' })}</div>
            <p className="text-xs text-muted-foreground mt-1">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate transition-all border-l-4 border-l-green-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Validated Docs</CardTitle>
            <FileCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.validated}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready for export</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate transition-all border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <FileClock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate transition-all border-l-4 border-l-destructive">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rejected}</div>
            <p className="text-xs text-muted-foreground mt-1">Quality issues</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 hover-elevate">
          <CardHeader>
            <CardTitle>Processing Status</CardTitle>
            <CardDescription>Document distribution by current status.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2 ml-4">
                {chartData.map((item) => (
                   <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-medium">{item.name}: {item.value}</span>
                   </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3 hover-elevate">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest processed documents.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentDocs.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between border-b border-border/40 last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${
                      doc.status === 'Validated' ? 'bg-green-100 text-green-700' :
                      doc.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                      doc.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {doc.status === 'Validated' ? <CheckCircle size={16} /> :
                       doc.status === 'Pending' ? <Clock size={16} /> :
                       doc.status === 'Rejected' ? <AlertCircle size={16} /> :
                       <FileText size={16} />}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none text-foreground">{doc.type} - {doc.reference}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {format(new Date(doc.uploadDate), "MMM dd, HH:mm")}
                      </p>
                    </div>
                  </div>
                  <div className="font-mono text-sm font-medium">
                    {doc.amount.toLocaleString('fr-TN', { style: 'currency', currency: 'TND' })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
