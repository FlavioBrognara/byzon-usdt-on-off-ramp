import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, Filter, TrendingUp, DollarSign, Activity, CheckCircle2 } from 'lucide-react';

// Mock data
const kpiData = {
  totalVolumeBRL: '2,350,000',
  totalVolumeUSDT: '450,000',
  transactions: '1,247',
  successRate: '98.5',
};

const recentTransactions = [
  {
    id: 'TX001',
    type: 'on-ramp',
    amount: '5,000 BRL',
    counterAmount: '950 USDT',
    rate: '5.263',
    customer: 'João Silva',
    status: 'completed',
    createdAt: '2024-09-08 14:30',
  },
  {
    id: 'TX002',
    type: 'off-ramp',
    amount: '1,000 USDT',
    counterAmount: '5,200 BRL',
    rate: '5.200',
    customer: 'Maria Santos',
    status: 'pending',
    createdAt: '2024-09-08 14:15',
  },
  {
    id: 'TX003',
    type: 'convert',
    amount: '2,500 BRL',
    counterAmount: '475 USDT',
    rate: '5.263',
    customer: 'Pedro Costa',
    status: 'completed',
    createdAt: '2024-09-08 13:45',
  },
];

const getStatusBadge = (status: string) => {
  const variants = {
    completed: { variant: 'default' as const, className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
    pending: { variant: 'outline' as const, className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
    failed: { variant: 'destructive' as const, className: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
  };
  
  const config = variants[status as keyof typeof variants] || variants.pending;
  return (
    <Badge variant={config.variant} className={config.className}>
      {status}
    </Badge>
  );
};

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Volume (BRL)
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">R$ {kpiData.totalVolumeBRL}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Volume (USDT)
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpiData.totalVolumeUSDT} USDT</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Transactions
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpiData.transactions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Success Rate
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{kpiData.successRate}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row - Placeholder for now */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Volume Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center text-muted-foreground">
              Chart placeholder - Volume data visualization
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transaction Outcomes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-center justify-center text-muted-foreground">
              Chart placeholder - Success vs Failed transactions
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <CardTitle>Recent Transactions</CardTitle>
            <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="on-ramp">On-ramp</SelectItem>
                  <SelectItem value="off-ramp">Off-ramp</SelectItem>
                  <SelectItem value="convert">Convert</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Counter Amount</TableHead>
                <TableHead>Rate</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created At</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTransactions.map((tx) => (
                <TableRow key={tx.id} className="cursor-pointer hover:bg-accent/50">
                  <TableCell className="font-mono text-sm">{tx.id}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{tx.amount}</TableCell>
                  <TableCell>{tx.counterAmount}</TableCell>
                  <TableCell className="font-mono">{tx.rate}</TableCell>
                  <TableCell>{tx.customer}</TableCell>
                  <TableCell>{getStatusBadge(tx.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{tx.createdAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;