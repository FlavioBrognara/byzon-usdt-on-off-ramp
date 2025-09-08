import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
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
import { Search, Filter, Plus, ArrowUpDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data
const payouts = [
  {
    id: 'PO001',
    receiver: 'João Silva',
    amount: '1,000 USDT → 5,200 BRL',
    method: 'PIX',
    status: 'completed',
    createdAt: '2024-09-08 14:30',
  },
  {
    id: 'PO002',
    receiver: 'Maria Santos',
    amount: '500 USDT → 2,600 BRL',
    method: 'Bank Transfer',
    status: 'pending',
    createdAt: '2024-09-08 14:15',
  },
  {
    id: 'PO003',
    receiver: 'Pedro Costa',
    amount: '2,000 USDT → 10,400 BRL',
    method: 'PIX',
    status: 'processing',
    createdAt: '2024-09-08 13:45',
  },
];

const customers = [
  { id: 'cust1', name: 'João Silva', pixKey: 'joao@email.com', bankAccount: 'Banco do Brasil - 1234-5' },
  { id: 'cust2', name: 'Maria Santos', pixKey: '11987654321', bankAccount: 'Itaú - 5678-9' },
  { id: 'cust3', name: 'Pedro Costa', pixKey: 'pedro.costa@email.com', bankAccount: null },
];

const Payouts: React.FC = () => {
  const [selectedReceiver, setSelectedReceiver] = useState('');
  const [amount, setAmount] = useState('');
  const [amountType, setAmountType] = useState<'USDT' | 'BRL'>('USDT');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [reference, setReference] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const selectedCustomer = customers.find(c => c.id === selectedReceiver);

  const handleCreatePayout = async () => {
    if (!selectedReceiver || !amount || !paymentMethod) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setIsCreating(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsCreating(false);
      setSelectedReceiver('');
      setAmount('');
      setPaymentMethod('');
      setReference('');
      
      toast({
        title: 'Payout Created',
        description: 'Your payout request has been submitted successfully.',
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      });
    }, 1500);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: { className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
      pending: { className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
      processing: { className: 'bg-sky-500/10 text-sky-600 border-sky-500/20' },
      failed: { className: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
      cancelled: { className: 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20' },
    };
    
    const config = variants[status as keyof typeof variants] || variants.pending;
    return (
      <Badge variant="outline" className={config.className}>
        {status}
      </Badge>
    );
  };

  const getMethodBadge = (method: string) => {
    return (
      <Badge variant="outline" className="capitalize">
        {method}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Create Payout Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Create Payout
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="receiver">Receiver *</Label>
              <Select value={selectedReceiver} onValueChange={setSelectedReceiver}>
                <SelectTrigger>
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((customer) => (
                    <SelectItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount *</Label>
              <div className="flex gap-2">
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="flex-1"
                />
                <Select value={amountType} onValueChange={(value) => setAmountType(value as 'USDT' | 'BRL')}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USDT">USDT</SelectItem>
                    <SelectItem value="BRL">BRL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {selectedCustomer && (
            <div className="space-y-2">
              <Label>Payment Destination</Label>
              <div className="space-y-2">
                {selectedCustomer.pixKey && (
                  <div 
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'pix' ? 'border-primary bg-accent' : 'border-border hover:bg-accent/50'
                    }`}
                    onClick={() => setPaymentMethod('pix')}
                  >
                    <div className="font-medium">PIX</div>
                    <div className="text-sm text-muted-foreground">{selectedCustomer.pixKey}</div>
                  </div>
                )}
                {selectedCustomer.bankAccount && (
                  <div 
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      paymentMethod === 'bank' ? 'border-primary bg-accent' : 'border-border hover:bg-accent/50'
                    }`}
                    onClick={() => setPaymentMethod('bank')}
                  >
                    <div className="font-medium">Bank Transfer</div>
                    <div className="text-sm text-muted-foreground">{selectedCustomer.bankAccount}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="reference">Reference / Memo (Optional)</Label>
            <Textarea
              id="reference"
              placeholder="Optional reference or memo for this payout"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              rows={2}
            />
          </div>

          <Button 
            onClick={handleCreatePayout}
            disabled={isCreating || !selectedReceiver || !amount || !paymentMethod}
            className="w-full md:w-auto"
          >
            {isCreating ? 'Creating...' : 'Create Payout'}
          </Button>
        </CardContent>
      </Card>

      {/* Payouts Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <CardTitle>Payouts</CardTitle>
            <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="pix">PIX</SelectItem>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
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
                <TableHead>
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-medium">
                    ID
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>Receiver</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-medium">
                    Created At
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payouts.map((payout) => (
                <TableRow key={payout.id} className="hover:bg-accent/50">
                  <TableCell className="font-mono text-sm">{payout.id}</TableCell>
                  <TableCell className="font-medium">{payout.receiver}</TableCell>
                  <TableCell className="font-mono text-sm">{payout.amount}</TableCell>
                  <TableCell>{getMethodBadge(payout.method)}</TableCell>
                  <TableCell>{getStatusBadge(payout.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{payout.createdAt}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Payouts;