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
import { Plus, UserPlus, Trash2, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data
const teamMembers = [
  {
    id: 'member_001',
    name: 'João Silva',
    email: 'joao@company.com',
    role: 'Owner',
    status: 'Active',
    joinedAt: '2024-08-01',
  },
  {
    id: 'member_002',
    name: 'Maria Santos',
    email: 'maria@company.com',
    role: 'Admin',
    status: 'Active',
    joinedAt: '2024-08-15',
  },
  {
    id: 'member_003',
    name: 'Pedro Costa',
    email: 'pedro@company.com',
    role: 'Operator',
    status: 'Active',
    joinedAt: '2024-09-01',
  },
  {
    id: 'member_004',
    name: 'Ana Oliveira',
    email: 'ana@company.com',
    role: 'Viewer',
    status: 'Invited',
    joinedAt: '2024-09-05',
  },
];

const roles = [
  {
    id: 'Owner',
    name: 'Owner',
    description: 'Full access including billing and organization settings',
  },
  {
    id: 'Admin',
    name: 'Admin',
    description: 'Manage keys, team, payouts, customers, and conversions',
  },
  {
    id: 'Operator',
    name: 'Operator',
    description: 'Execute conversions and payouts, manage customers',
  },
  {
    id: 'Viewer',
    name: 'Viewer',
    description: 'Read-only access to dashboards and data',
  },
];

const Team: React.FC = () => {
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('');
  const [isInviting, setIsInviting] = useState(false);
  const { toast } = useToast();

  const handleInvite = async () => {
    if (!inviteEmail || !inviteRole) {
      toast({
        title: 'Missing Information',
        description: 'Please provide both email and role.',
        variant: 'destructive',
      });
      return;
    }

    // Check for duplicate email
    const existingMember = teamMembers.find(member => member.email === inviteEmail);
    if (existingMember) {
      toast({
        title: 'Email Already Exists',
        description: 'This email is already associated with a team member.',
        variant: 'destructive',
        });
      return;
    }

    setIsInviting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: 'Invitation Sent',
        description: `Invitation sent to ${inviteEmail} as ${inviteRole}.`,
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      });
      
      setIsInviteDialogOpen(false);
      setInviteEmail('');
      setInviteRole('');
      setIsInviting(false);
    }, 1500);
  };

  const handleRoleChange = (memberId: string, newRole: string) => {
    const member = teamMembers.find(m => m.id === memberId);
    if (member) {
      toast({
        title: 'Role Updated',
        description: `${member.name}'s role has been updated to ${newRole}.`,
        className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      });
    }
  };

  const handleRemoveMember = (memberId: string, memberName: string) => {
    toast({
      title: 'Member Removed',
      description: `${memberName} has been removed from the team.`,
      className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    });
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      Active: { className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
      Invited: { className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
      Inactive: { className: 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20' },
    };
    
    const config = variants[status as keyof typeof variants] || variants.Active;
    return (
      <Badge variant="outline" className={config.className}>
        {status}
      </Badge>
    );
  };

  const getRoleBadge = (role: string) => {
    const variants = {
      Owner: { className: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
      Admin: { className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
      Operator: { className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
      Viewer: { className: 'bg-zinc-500/10 text-zinc-600 border-zinc-500/20' },
    };
    
    const config = variants[role as keyof typeof variants] || variants.Viewer;
    return (
      <Badge variant="outline" className={config.className}>
        {role}
      </Badge>
    );
  };

  const canChangeRole = (currentUserRole: string, targetRole: string) => {
    // Owner can change any role except to Owner
    // Admin cannot grant Owner role
    // Others cannot change roles
    return currentUserRole === 'Owner' && targetRole !== 'Owner';
  };

  const canRemoveMember = (currentUserRole: string, targetRole: string) => {
    // Owner can remove anyone except other Owners
    // Admin can remove Operators and Viewers
    return (currentUserRole === 'Owner' && targetRole !== 'Owner') ||
           (currentUserRole === 'Admin' && ['Operator', 'Viewer'].includes(targetRole));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h1 className="text-2xl font-semibold">Team</h1>
          <p className="text-muted-foreground">Manage team members and their roles</p>
        </div>
        <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="member@company.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <Select value={inviteRole} onValueChange={setInviteRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        <div>
                          <div className="font-medium">{role.name}</div>
                          <div className="text-xs text-muted-foreground">{role.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleInvite} disabled={isInviting}>
                  {isInviting ? 'Sending...' : 'Send Invitation'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Team Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow key={member.id} className="hover:bg-accent/50">
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell className="text-sm">{member.email}</TableCell>
                  <TableCell>
                    {member.role === 'Owner' ? (
                      getRoleBadge(member.role)
                    ) : (
                      <Select 
                        value={member.role} 
                        onValueChange={(newRole) => handleRoleChange(member.id, newRole)}
                        disabled={!canChangeRole('Owner', member.role)} // Simulating current user as Owner
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.filter(role => role.id !== 'Owner').map((role) => (
                            <SelectItem key={role.id} value={role.id}>
                              {role.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                  <TableCell>{getStatusBadge(member.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{member.joinedAt}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {member.status === 'Invited' && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="h-3 w-3" />
                        </Button>
                      )}
                      {member.role !== 'Owner' && canRemoveMember('Owner', member.role) && (
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Remove Team Member</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will remove {member.name} from the team and immediately 
                                invalidate their access. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleRemoveMember(member.id, member.name)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Remove Member
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Roles Information */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map((role) => (
              <div key={role.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  {getRoleBadge(role.name)}
                </div>
                <p className="text-sm text-muted-foreground">{role.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Team;
