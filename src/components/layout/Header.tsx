import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Menu, X, BookmarkPlus, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const genres = ['Action', 'Romance', 'Sci-Fi', 'Fantasy', 'Horror', 'Comedy'];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="font-display font-bold text-primary text-xl">A</span>
            </div>
            <span className="font-display font-bold text-xl tracking-wider hidden sm:block">
              <span className="text-primary">ANIME</span>
              <span className="text-foreground">HUB</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/browse" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Browse
            </Link>
            {genres.slice(0, 4).map((genre) => (
              <Link
                key={genre}
                to={`/browse?genre=${genre.toLowerCase()}`}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                {genre}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="w-5 h-5" />
            </Button>

            {user ? (
              <>
                <Button variant="ghost" size="icon" asChild className="hidden sm:flex">
                  <Link to="/watchlist">
                    <BookmarkPlus className="w-5 h-5" />
                  </Link>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to="/watchlist" className="flex items-center gap-2">
                        <BookmarkPlus className="w-4 h-4" />
                        My Watchlist
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="flex items-center gap-2 text-destructive">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button variant="hero" size="sm" asChild>
                <Link to="/auth">Sign In</Link>
              </Button>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in">
            <nav className="flex flex-col gap-2">
              <Link
                to="/browse"
                className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Browse All
              </Link>
              {genres.map((genre) => (
                <Link
                  key={genre}
                  to={`/browse?genre=${genre.toLowerCase()}`}
                  className="px-4 py-2 text-muted-foreground hover:bg-secondary rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {genre}
                </Link>
              ))}
              {user && (
                <Link
                  to="/watchlist"
                  className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Watchlist
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
