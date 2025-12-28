import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="font-display font-bold text-primary text-xl">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-wider">
                <span className="text-primary">ANIME</span>
                <span className="text-foreground">HUB</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your ultimate destination for streaming the best anime from around the world.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Browse</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/browse?genre=action" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Action
                </Link>
              </li>
              <li>
                <Link to="/browse?genre=romance" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Romance
                </Link>
              </li>
              <li>
                <Link to="/browse?genre=sci-fi" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Sci-Fi
                </Link>
              </li>
              <li>
                <Link to="/browse?genre=fantasy" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Fantasy
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} AnimeHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
