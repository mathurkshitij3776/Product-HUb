import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { GithubIcon, GoogleIcon } from './icons';

interface AuthFormProps {
    onLoginSuccess: () => void;
}

// In a real Next.js app, these forms would be wrapped in a <form> tag
// with an `action` attribute pointing to the server action (e.g., action={signIn}).
// For this simulation, we'll use onClick handlers on the buttons.
export const AuthForm: React.FC<AuthFormProps> = ({ onLoginSuccess }) => {
    
    const handleEmailSignIn = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        console.log("Signing in with email... (This would call the signIn server action)");
        onLoginSuccess();
    }
    
    const handleEmailSignUp = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        console.log("Signing up with email... (This would call the signUp server action)");
        alert("Sign-up successful! A confirmation email would be sent. Please sign in.");
    }

    const handleOAuthSignIn = (provider: 'google' | 'github') => {
        console.log(`Signing in with ${provider}... (This would call the signInWithOAuth server action)`);
        // In a real app, this would redirect the user. We'll simulate a login for demo purposes.
        onLoginSuccess();
    };

    return (
        <div className="max-w-md mx-auto">
            <Tabs defaultValue="sign-in" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-slate-800">
                    <TabsTrigger value="sign-in">Sign In</TabsTrigger>
                    <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
                </TabsList>
                <TabsContent value="sign-in">
                    <Card className="border-slate-800">
                        <CardHeader>
                            <CardTitle>Sign In</CardTitle>
                            <CardDescription>Enter your credentials to access your account.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email-signin">Email</Label>
                                <Input id="email-signin" type="email" placeholder="m@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password-signin">Password</Label>
                                <Input id="password-signin" type="password" required />
                            </div>
                            <Button onClick={handleEmailSignIn} type="submit" className="w-full">Sign In</Button>
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-slate-800" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" onClick={() => handleOAuthSignIn('github')}>
                                    <GithubIcon className="mr-2 h-4 w-4" /> Github
                                </Button>
                                <Button variant="outline" onClick={() => handleOAuthSignIn('google')}>
                                    <GoogleIcon className="mr-2 h-4 w-4" /> Google
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="sign-up">
                    <Card className="border-slate-800">
                        <CardHeader>
                            <CardTitle>Sign Up</CardTitle>
                            <CardDescription>Create a new account to get started.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email-signup">Email</Label>
                                <Input id="email-signup" type="email" placeholder="m@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password-signup">Password</Label>
                                <Input id="password-signup" type="password" required />
                            </div>
                            <Button onClick={handleEmailSignUp} type="submit" className="w-full">Create Account</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
};