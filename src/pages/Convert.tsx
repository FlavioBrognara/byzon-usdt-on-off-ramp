import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { ArrowDown, Clock, X, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Quote {
  price: number;
  fee: number;
  expiresAt: Date;
  type: 'on-ramp' | 'off-ramp';
}

// Mock recent conversions
const recentConversions = [
  {
    id: 'CNV001',
    type: 'on-ramp',
    amount: '5,000 BRL → 950 USDT',
    status: 'completed',
    createdAt: '2024-09-08 14:30',
  },
  {
    id: 'CNV002',
    type: 'off-ramp',
    amount: '1,000 USDT → 5,200 BRL',
    status: 'processing',
    createdAt: '2024-09-08 14:15',
  },
  {
    id: 'CNV003',
    type: 'on-ramp',
    amount: '2,500 BRL → 475 USDT',
    status: 'completed',
    createdAt: '2024-09-08 13:45',
  },
];

const Convert: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'on-ramp' | 'off-ramp'>('on-ramp');
  const [amount, setAmount] = useState('');
  const [customer, setCustomer] = useState('');
  const [quote, setQuote] = useState<Quote | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isRequesting, setIsRequesting] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const { toast } = useToast();

  // Countdown timer for quote expiry
  useEffect(() => {
    if (quote && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (quote && timeLeft === 0) {
      setQuote(null);
      toast({
        title: 'Quote Expired',
        description: 'Please request a new quote to continue.',
        variant: 'destructive',
      });
    }
  }, [quote, timeLeft, toast]);

  const handleRequestQuote = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: 'Invalid Amount',
        description: 'Please enter a valid amount.',
        variant: 'destructive',
      });
      return;
    }

    setIsRequesting(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockQuote: Quote = {
        price: activeTab === 'on-ramp' ? 5.263 : 5.200,
        fee: parseFloat(amount) * 0.001, // 0.1% fee
        expiresAt: new Date(Date.now() + 30000), // 30 seconds
        type: activeTab,
      };
      
      setQuote(mockQuote);
      setTimeLeft(30);
      setIsRequesting(false);
      
      toast({
        title: 'Quote Generated',
        description: 'Your quote is valid for 30 seconds.',
      });
    }, 1500);
  };

  const handleExecute = async () => {
    if (!quote) return;

    setIsExecuting(true);
    
    // Simulate API call
    setTimeout(() => {
      setQuote(null);
      setTimeLeft(0);
      setAmount('');
      setCustomer('');
      setIsExecuting(false);
      
      toast({
        title: 'Conversion Successful',
        description: 'Your conversion has been executed successfully.',
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      });
    }, 2000);
  };

  const handleCancelQuote = () => {
    setQuote(null);
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  const calculateOutput = () => {
    if (!amount || !quote) return '';
    const inputAmount = parseFloat(amount);
    const outputAmount = activeTab === 'on-ramp' 
      ? inputAmount / quote.price 
      : inputAmount * quote.price;
    return outputAmount.toFixed(2);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: { className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
      processing: { className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
      failed: { className: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
    };
    
    const config = variants[status as keyof typeof variants] || variants.processing;
    return (
      <Badge variant="outline" className={config.className}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Pane: Convert Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Convert</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'on-ramp' | 'off-ramp')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="on-ramp">On-ramp (BRL → USDT)</TabsTrigger>
                  <TabsTrigger value="off-ramp">Off-ramp (USDT → BRL)</TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="space-y-4 mt-6">
                  {/* Quote Banner */}
                  {quote && (
                    <div className="p-4 border border-emerald-500/20 bg-emerald-500/10 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-emerald-600" />
                          <span className="text-sm font-medium text-emerald-600">
                            Quote Active - {formatTime(timeLeft)} remaining
                          </span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={handleCancelQuote}
                          className="h-6 w-6 text-emerald-600"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="mt-2 text-sm text-emerald-600">
                        Rate: {quote.price.toFixed(3)} {activeTab === 'on-ramp' ? 'BRL/USDT' : 'BRL/USDT'} | 
                        Fee: {quote.fee.toFixed(2)} {activeTab === 'on-ramp' ? 'BRL' : 'USDT'}
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount">
                        Amount ({activeTab === 'on-ramp' ? 'BRL' : 'USDT'})
                      </Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder={`Enter amount in ${activeTab === 'on-ramp' ? 'BRL' : 'USDT'}`}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        disabled={!!quote}
                      />
                      <p className="text-xs text-muted-foreground">
                        {activeTab === 'on-ramp' ? 'Minimum: 100 BRL' : 'Minimum: 20 USDT'}
                      </p>
                    </div>

                    {quote && (
                      <div className="flex items-center justify-center py-2">
                        <ArrowDown className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}

                    {quote && (
                      <div className="space-y-2">
                        <Label>
                          You will receive ({activeTab === 'on-ramp' ? 'USDT' : 'BRL'})
                        </Label>
                        <Input
                          value={calculateOutput()}
                          disabled
                          className="bg-muted"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="customer">Customer (Optional)</Label>
                      <Select value={customer} onValueChange={setCustomer} disabled={!!quote}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select customer to attribute this trade" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="customer1">João Silva</SelectItem>
                          <SelectItem value="customer2">Maria Santos</SelectItem>
                          <SelectItem value="customer3">Pedro Costa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2 pt-4">
                      {!quote ? (
                        <Button 
                          onClick={handleRequestQuote} 
                          disabled={isRequesting || !amount}
                          className="flex-1"
                        >
                          {isRequesting ? (
                            <>
                              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                              Requesting Quote...
                            </>
                          ) : (
                            'Request Quote'
                          )}
                        </Button>
                      ) : (
                        <Button 
                          onClick={handleExecute} 
                          disabled={isExecuting || timeLeft === 0}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                        >
                          {isExecuting ? (
                            <>
                              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                              Executing...
                            </>
                          ) : (
                            'Execute Conversion'
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right Pane: Recent Conversions */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Conversions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentConversions.map((conversion) => (
                    <TableRow key={conversion.id}>
                      <TableCell className="font-mono text-xs">{conversion.id}</TableCell>
                      <TableCell className="text-xs">{conversion.amount}</TableCell>
                      <TableCell>{getStatusBadge(conversion.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Convert;