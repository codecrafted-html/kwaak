import { Gamepad2, Smartphone, Heart, Star } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[hsl(270,100%,50%)] py-12 px-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-5 right-20 w-16 h-16 bg-[hsl(45,100%,60%)] rounded-full opacity-40 blob" />
      <div className="absolute bottom-5 left-20 w-12 h-12 bg-[hsl(330,100%,65%)] rounded-full opacity-40 blob" style={{ animationDelay: '-2s' }} />
      
      {/* Floating stars */}
      <Star className="absolute top-8 left-[40%] w-5 h-5 text-secondary fill-secondary opacity-50 float" />
      <Star className="absolute bottom-12 right-[35%] w-4 h-4 text-primary fill-primary opacity-50 float" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-extrabold mb-4 text-foreground uppercase text-stroke-sm jelly-hover inline-block cursor-default">
              Kwaak Studios
            </h3>
            <p className="text-foreground/80 font-medium">
              Creating awesome games that bring joy to players around the world! 🎮
            </p>
          </div>

          {/* Platforms */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground uppercase">Platforms</h4>
            <ul className="space-y-3">
              <li>
                <a href="#games" className="group text-foreground/80 hover:text-foreground flex items-center gap-2 font-medium transition-all hover:translate-x-2">
                  <Smartphone className="h-5 w-5 group-hover:animate-[wiggle_0.4s_ease]" />
                  Android Games
                </a>
              </li>
              <li>
                <a href="https://www.roblox.com" target="_blank" rel="noopener noreferrer" className="group text-foreground/80 hover:text-foreground flex items-center gap-2 font-medium transition-all hover:translate-x-2">
                  <Gamepad2 className="h-5 w-5 group-hover:animate-[wiggle_0.4s_ease]" />
                  Roblox Games
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground uppercase">Connect</h4>
            <p className="text-foreground/80 font-medium">
              Follow us for updates on new games and features! More social links coming soon!
            </p>
          </div>
        </div>

        <div className="border-t-4 border-foreground/20 pt-8 text-center">
          <p className="text-foreground/80 font-medium flex items-center justify-center gap-2">
            Made with <Heart className="h-5 w-5 text-primary fill-primary animate-[pulse-pop_1s_ease-in-out_infinite]" /> by Kwaak Studios © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
