import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Search, Filter, Plus, Edit2, ArrowUpDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data
const customers = [
  {
    id: 'CUST001',
    name: 'João Silva',
    kind: 'both',
    document: '123.456.789-00',
    email: 'joao@email.com',
    pixKey: 'joao@email.com',
    walletAddr: '0x1234...5678',
    createdAt: '2024-09-01',
  },
  {
    id: 'CUST002',
    name: 'Maria Santos',
    kind: 'receiver',
    document: '987.654.321-00',
    email: 'maria@email.com',
    pixKey: '+5511987654321',
    walletAddr: '0x8765...4321',
    createdAt: '2024-09-02',
  },
  {
    id: 'CUST003',
    name: 'Pedro Costa',
    kind: 'sender',
    document: '456.789.123-00',
    email: 'pedro@email.com',
    pixKey: 'pedro.costa@email.com',
    walletAddr: '0x9876...1234',
    createdAt: '2024-09-03',
  },
];

interface Customer {
  id?: string;
  name: string;
  kind: string;
  document: string;
  email: string;
  pixKey: string;
  walletAddr: string;
  bankCode?: string;
  bankBranch?: string;
  bankAccount?: string;
  bankAccountType?: string;
}

const Customers: React.FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<Customer>({
    name: '',
    kind: '',
    document: '',
    email: '',
    pixKey: '',
    walletAddr: '',
    bankCode: '',
    bankBranch: '',
    bankAccount: '',
    bankAccountType: '',
  });
  const { toast } = useToast();

  const handleInputChange = (field: keyof Customer, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Basic validation
    if (!formData.name || !formData.kind || !formData.document) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    // Simulate API call
    setTimeout(() => {
      toast({
        title: editingCustomer ? 'Customer Updated' : 'Customer Created',
        description: `Customer ${formData.name} has been ${editingCustomer ? 'updated' : 'created'} successfully.`,
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      });
      
      setIsDialogOpen(false);
      setEditingCustomer(null);
      setFormData({
        name: '',
        kind: '',
        document: '',
        email: '',
        pixKey: '',
        walletAddr: '',
        bankCode: '',
        bankBranch: '',
        bankAccount: '',
        bankAccountType: '',
      });
    }, 1000);
  };

  const handleEdit = (customer: any) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      kind: customer.kind,
      document: customer.document,
      email: customer.email || '',
      pixKey: customer.pixKey || '',
      walletAddr: customer.walletAddr || '',
      bankCode: '',
      bankBranch: '',
      bankAccount: '',
      bankAccountType: '',
    });
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingCustomer(null);
    setFormData({
      name: '',
      kind: '',
      document: '',
      email: '',
      pixKey: '',
      walletAddr: '',
      bankCode: '',
      bankBranch: '',
      bankAccount: '',
      bankAccountType: '',
    });
    setIsDialogOpen(true);
  };

  const getKindBadge = (kind: string) => {
    const variants = {
      sender: { className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
      receiver: { className: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
      both: { className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
    };
    
    const config = variants[kind as keyof typeof variants] || variants.both;
    return (
      <Badge variant="outline" className={config.className}>
        {kind}
      </Badge>
    );
  };

  const formatDocument = (doc: string) => {
    // Simple CPF formatting
    return doc.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  };

  const truncateAddress = (addr: string) => {
    if (addr.length <= 12) return addr;
    return `${addr.slice(0, 6)}...${addr.slice(-6)}`;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-semibold">Customers</h1>
          <p className="text-muted-foreground">Manage senders and receivers for transactions</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreate}>
              <Plus className="mr-2 h-4 w-4" />
              Add Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingCustomer ? 'Edit Customer' : 'Create Customer'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="kind">Kind *</Label>
                  <Select value={formData.kind} onValueChange={(value) => handleInputChange('kind', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select customer type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sender">Sender</SelectItem>
                      <SelectItem value="receiver">Receiver</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Full name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="document">Document (CPF/CNPJ) *</Label>
                  <Input
                    id="document"
                    value={formData.document}
                    onChange={(e) => handleInputChange('document', e.target.value)}
                    placeholder="123.456.789-00"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pixKey">PIX Key</Label>
                  <Input
                    id="pixKey"
                    value={formData.pixKey}
                    onChange={(e) => handleInputChange('pixKey', e.target.value)}
                    placeholder="email, phone, or random key"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="walletAddr">Wallet Address (USDT)</Label>
                  <Input
                    id="walletAddr"
                    value={formData.walletAddr}
                    onChange={(e) => handleInputChange('walletAddr', e.target.value)}
                    placeholder="0x..."
                  />
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Bank Account (Optional)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankCode">Bank Code</Label>
                    <Input
                      id="bankCode"
                      value={formData.bankCode}
                      onChange={(e) => handleInputChange('bankCode', e.target.value)}
                      placeholder="001, 033, 104, etc."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bankBranch">Branch</Label>
                    <Input
                      id="bankBranch"
                      value={formData.bankBranch}
                      onChange={(e) => handleInputChange('bankBranch', e.target.value)}
                      placeholder="1234"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankAccount">Account Number</Label>
                    <Input
                      id="bankAccount"
                      value={formData.bankAccount}
                      onChange={(e) => handleInputChange('bankAccount', e.target.value)}
                      placeholder="12345-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bankAccountType">Account Type</Label>
                    <Select value={formData.bankAccountType} onValueChange={(value) => handleInputChange('bankAccountType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="checking">Checking</SelectItem>
                        <SelectItem value="savings">Savings</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  {editingCustomer ? 'Update' : 'Create'} Customer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <CardTitle>All Customers</CardTitle>
            <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name, document, email..." className="pl-8 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Kind" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Kinds</SelectItem>
                  <SelectItem value="sender">Sender</SelectItem>
                  <SelectItem value="receiver">Receiver</SelectItem>
                  <SelectItem value="both">Both</SelectItem>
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
                    Name
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>Kind</TableHead>
                <TableHead>Document</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>PIX Key</TableHead>
                <TableHead>Wallet Address</TableHead>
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
              {customers.map((customer) => (
                <TableRow key={customer.id} className="hover:bg-accent/50">
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>{getKindBadge(customer.kind)}</TableCell>
                  <TableCell className="font-mono text-sm">{formatDocument(customer.document)}</TableCell>
                  <TableCell className="text-sm">{customer.email}</TableCell>
                  <TableCell className="font-mono text-sm">{customer.pixKey}</TableCell>
                  <TableCell className="font-mono text-sm">{truncateAddress(customer.walletAddr)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{customer.createdAt}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEdit(customer)}
                    >
                      <Edit2 className="h-3 w-3" />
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

export default Customers;