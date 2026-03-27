import { DumbbellIcon, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { useAuth } from "../../context/AuthContext";
import { UserButton } from "@neondatabase/neon-js/auth/react";
import { useState } from "react";

export default function Navbar(){
    const {user} = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link to={'/'} className="flex items-center gap-2 text-foreground hover:text-accent transition-colors flex-shrink-0">
                        <DumbbellIcon className="h-6 w-6 text-accent"/>
                        <span className="font-bold text-lg hidden sm:inline">GymAI</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-4">
                        {user ? (
                            <>
                                <Link to={'/profile'}>
                                    <Button size="sm" variant="ghost">
                                        My Plan
                                    </Button>
                                </Link>
                                <UserButton className="bg-accent py-0"/>
                            </>
                        ) : (
                            <>
                                <Link to={'/auth/sign-in'}>
                                    <Button size="sm" variant="ghost">
                                        Sign In
                                    </Button>
                                </Link>
                                <Link to={'/auth/sign-up'}>
                                    <Button size="sm">
                                        Sign Up
                                    </Button>
                                </Link>
                            </>
                        )}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden p-2 hover:bg-card rounded-lg transition-colors"
                    >
                        {isOpen ? (
                            <X className="h-6 w-6 text-foreground" />
                        ) : (
                            <Menu className="h-6 w-6 text-foreground" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <nav className="md:hidden pb-4 space-y-2 animate-in fade-in">
                        {user ? (
                            <>
                                <Link 
                                    to={'/profile'}
                                    onClick={() => setIsOpen(false)}
                                    className="block"
                                >
                                    <Button size="sm" variant="ghost" className="w-full justify-start">
                                        My Plan
                                    </Button>
                                </Link>
                                <div className="px-2">
                                    <UserButton className="bg-accent py-0"/>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to={'/auth/sign-in'}
                                    onClick={() => setIsOpen(false)}
                                    className="block"
                                >
                                    <Button size="sm" variant="ghost" className="w-full justify-start">
                                        Sign In
                                    </Button>
                                </Link>
                                <Link 
                                    to={'/auth/sign-up'}
                                    onClick={() => setIsOpen(false)}
                                    className="block"
                                >
                                    <Button size="sm" className="w-full justify-start">
                                        Sign Up
                                    </Button>
                                </Link>
                            </>
                        )}
                    </nav>
                )}
            </div>
        </header>
    );
}