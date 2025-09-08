import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Copy, Trash2, Key, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data
const apiKeys = [
  {
    id: 'key_001',
    label: 'Production API',
    prefix: 'pk_live_1234',
    scopes: ['read', 'write', 'payouts'],
    createdAt: '2024-09-01',
    lastUsed: '2024-09-08',
  },
  {
    id: 'key_002',
    label: 'Dashboard Integration',
    prefix: 'pk_test_5678',
    scopes: ['read', 'customers'],
    createdAt: '2024-09-05',
    lastUsed: '2024-09-07',
  },
  {
    id: 'key_003',
    label: 'Mobile App',
    prefix: 'pk_live_9012',
    scopes: ['read', 'convert'],
    createdAt: '2024-09-03',
    lastUsed: 'Never',
  },
];

const availableScopes = [
  { id: 'read', label: 'Read', description: 'Read access to transactions and data' },
  { id: 'write', label: 'Write', description: 'Create and update resources' },
  { id: 'payouts', label: 'Payouts', description: 'Create and manage payouts' },
  { id: 'customers', label: 'Customers', description: 'Manage customer records' },
  { id: 'convert', label: 'Convert', description: 'Execute currency conversions' },
];

const ApiKeys: React.FC = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isSecretDialogOpen, setIsSecretDialogOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [generatedSecret, setGeneratedSecret] = useState('');
  const [secretVisible, setSecretVisible] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const handleScopeChange = (scopeId: string, checked: boolean) => {
    if (checked) {
      setSelectedScopes([...selectedScopes, scopeId]);
    } else {
      setSelectedScopes(selectedScopes.filter(id => id !== scopeId));
    }
  };

  const handleCreateKey = async () => {
    if (!label || selectedScopes.length === 0) {
      toast({
        title: 'Missing Information',
        description: 'Please provide a label and select at least one scope.',
        variant: 'destructive',
      });
      return;
    }

    setIsCreating(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockSecret = `sk_live_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      setGeneratedSecret(mockSecret);
      setIsCreating(false);
      setIsCreateDialogOpen(false);
      setIsSecretDialogOpen(true);
      
      // Reset form
      setLabel('');
      setSelectedScopes([]);
    }, 1500);
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(generatedSecret);
    toast({
      title: 'Copied to Clipboard',
      description: 'API key has been copied to your clipboard.',
      className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    });
  };

  const handleCopyPrefix = (prefix: string) => {
    navigator.clipboard.writeText(prefix);
    toast({
      title: 'Copied to Clipboard',
      description: 'Key prefix has been copied to your clipboard.',
      className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    });
  };

  const handleRevokeKey = (keyId: string, label: string) => {
    toast({
      title: 'Key Revoked',
      description: `API key "${label}" has been revoked successfully.`,
      className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    });
  };

  const getScopeBadges = (scopes: string[]) => {
    const scopeColors = {
      read: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      write: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
      payouts: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      customers: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
      convert: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
    };

    return scopes.map(scope => (
      <Badge 
        key={scope} 
        variant="outline" 
        className={`text-xs ${scopeColors[scope as keyof typeof scopeColors] || 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20'}`}
      >
        {scope}
      </Badge>
    ));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-semibold">API Keys</h1>
          <p className="text-muted-foreground">Manage API keys for accessing your account</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create API Key
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create API Key</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="label">Label *</Label>
                <Input
                  id="label"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g., Production API, Mobile App"
                />
              </div>

              <div className="space-y-3">
                <Label>Scopes *</Label>
                <div className="space-y-3">
                  {availableScopes.map((scope) => (
                    <div key={scope.id} className="flex items-start space-x-3">
                      <Checkbox
                        id={scope.id}
                        checked={selectedScopes.includes(scope.id)}
                        onCheckedChange={(checked) => handleScopeChange(scope.id, !!checked)}
                      />
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor={scope.id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {scope.label}
                        </label>
                        <p className="text-xs text-muted-foreground">
                          {scope.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateKey} disabled={isCreating}>
                  {isCreating ? 'Creating...' : 'Create Key'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* API Keys Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your API Keys</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Label</TableHead>
                <TableHead>Key</TableHead>
                <TableHead>Scopes</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Last Used</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apiKeys.map((key) => (
                <TableRow key={key.id} className="hover:bg-accent/50">
                  <TableCell className="font-medium">{key.label}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="text-sm bg-muted px-2 py-1 rounded">
                        {key.prefix}••••••••••••
                      </code>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => handleCopyPrefix(key.prefix)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {getScopeBadges(key.scopes)}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{key.createdAt}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{key.lastUsed}</TableCell>
                  <TableCell>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Revoke API Key</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently revoke the API key "{key.label}". 
                            Any applications using this key will stop working immediately.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleRevokeKey(key.id, key.label)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Revoke Key
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Secret Display Dialog */}
      <Dialog open={isSecretDialogOpen} onOpenChange={setIsSecretDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              API Key Created
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-amber-700">Important</p>
                  <p className="text-sm text-amber-600">
                    This is the only time you will see the full API key. 
                    Please copy it and store it securely.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Your API Key</Label>
              <div className="flex items-center gap-2">
                <Input
                  type={secretVisible ? 'text' : 'password'}
                  value={generatedSecret}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setSecretVisible(!secretVisible)}
                >
                  {secretVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button variant="outline" size="icon" onClick={handleCopySecret}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button onClick={() => setIsSecretDialogOpen(false)}>
                I've Saved My Key
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApiKeys;