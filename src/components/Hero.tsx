import { Button } from "@/components/ui/button";
import { Download, ChevronDown, Sparkles, Star } from "lucide-react";
import kwaakLogo from "@/assets/kwaak-logo.webp";

const Hero = () => {
  const scrollToGames = () => {
    document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[hsl(270,100%,65%)] via-[hsl(330,100%,60%)] to-[hsl(180,85%,55%)]">
      {/* Floating decorative blobs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-[hsl(45,100%,60%)] rounded-full blob opacity-80" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-[hsl(330,100%,65%)] rounded-full blob opacity-80" style={{ animationDelay: '-2s' }} />
      <div className="absolute bottom-40 left-20 w-20 h-20 bg-[hsl(180,100%,50%)] rounded-full blob opacity-80" style={{ animationDelay: '-4s' }} />
      <div className="absolute bottom-60 right-10 w-28 h-28 bg-[hsl(45,100%,60%)] rounded-full blob opacity-80" style={{ animationDelay: '-3s' }} />
      
      {/* Floating stars */}
      <Star className="absolute top-[15%] left-[25%] w-8 h-8 text-secondary fill-secondary opacity-60 float" style={{ animationDelay: '0s' }} />
      <Star className="absolute top-[35%] right-[30%] w-6 h-6 text-primary fill-primary opacity-60 float" style={{ animationDelay: '1s' }} />
      <Star className="absolute bottom-[25%] left-[35%] w-10 h-10 text-secondary fill-secondary opacity-60 float" style={{ animationDelay: '2s' }} />
      <Star className="absolute top-[55%] right-[15%] w-7 h-7 text-foreground fill-foreground opacity-40 float" style={{ animationDelay: '0.5s' }} />
      
      {/* Polka dots pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-[10%] left-[15%] w-8 h-8 bg-foreground rounded-full" />
        <div className="absolute top-[25%] right-[25%] w-6 h-6 bg-foreground rounded-full" />
        <div className="absolute top-[60%] left-[30%] w-10 h-10 bg-foreground rounded-full" />
        <div className="absolute top-[75%] right-[15%] w-8 h-8 bg-foreground rounded-full" />
        <div className="absolute top-[40%] left-[5%] w-6 h-6 bg-foreground rounded-full" />
        <div className="absolute top-[85%] left-[50%] w-8 h-8 bg-foreground rounded-full" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 text-center">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <img 
            src={kwaakLogo} 
            alt="Kwaak Studios Logo" 
            className="w-40 h-auto drop-shadow-[0_8px_0_hsl(270,100%,40%)] float jelly-hover cursor-pointer"
          />
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 tracking-tight text-foreground text-stroke drop-shadow-lg">
          Kwaak Studios
        </h1>
        
        <p className="text-xl md:text-2xl text-foreground/90 mb-10 max-w-2xl mx-auto font-semibold drop-shadow-md">
          Creating super fun gaming experiences for Android and Roblox! 
          Join millions of players in our adventure worlds! 🎮
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            size="lg" 
            className="group bg-primary hover:bg-primary/90 text-foreground text-xl px-10 py-7 rounded-full font-bold uppercase button-shadow hover:translate-y-1 hover:shadow-none transition-all duration-150"
            onClick={scrollToGames}
          >
            <Sparkles className="mr-2 h-6 w-6 group-hover:animate-[spin-once_0.5s_ease]" />
            Explore Games
          </Button>
          
          <Button 
            size="lg" 
            className="group bg-secondary text-secondary-foreground hover:bg-secondary/90 text-xl px-10 py-7 rounded-full font-bold uppercase yellow-shadow hover:translate-y-1 hover:shadow-none transition-all duration-150"
            asChild
          >
            <a href="/Desert_Quest_1.0.apk" download>
              <Download className="mr-2 h-6 w-6 group-hover:animate-bounce" />
              Download Now!
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer jelly-hover" onClick={scrollToGames}>
        <div className="bg-foreground/20 backdrop-blur-sm rounded-full p-3 hover:bg-foreground/30 transition-colors">
          <ChevronDown className="h-8 w-8 text-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
