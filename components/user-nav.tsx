import React from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import type { User } from '../App';

type Page = 'picks' | 'product-detail' | 'submit-product' | 'deals' | 'admin' | 'login' | 'buyer-dashboard' | 'company-profile';

interface UserNavProps {
    user: User;
    onLogout: () => void;
    onNavigate: (page: Page) => void;
}

const handleSignOut = (onLogout: () => void) => {
    console.log("Signing out... (This would call the signOut server action)");
    onLogout();
};

export function UserNav({ user, onLogout, onNavigate }: UserNavProps) {
    const getInitials = (name?: string) => {
        if (!name) return 'U';
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage
              src={user.avatar_url ?? ''}
              alt={user.full_name ?? "User avatar"}
            />
            <AvatarFallback>{getInitials(user.full_name)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 border-slate-800 bg-slate-900" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none text-white">{user.full_name ?? 'User'}</p>
            <p className="text-xs leading-none text-slate-400">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-800" />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => onNavigate('buyer-dashboard')} className="cursor-pointer">My Dashboard</DropdownMenuItem>
          <DropdownMenuItem onClick={() => onNavigate('company-profile')} className="cursor-pointer">My Company</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">Settings</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-slate-800" />
        <DropdownMenuItem onClick={() => handleSignOut(onLogout)} className="cursor-pointer">
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}