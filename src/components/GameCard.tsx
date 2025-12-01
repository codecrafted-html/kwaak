import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, ExternalLink, Gamepad2, Smartphone, Star } from "lucide-react";

interface GameCardProps {
  title: string;
  description: string;
  image: string;
  platform: "Android" | "Roblox";
  downloadLink?: string;
  externalLink?: string;
}

const GameCard = ({ title, description, image, platform, downloadLink, externalLink }: GameCardProps) => {
  const isAndroid = platform === "Android";
  
  return (
    <Card className="group overflow-hidden border-4 border-foreground/20 bg-card rounded-3xl playful-shadow jelly-hover cursor-pointer">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(180,85%,35%)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
        
        {/* Floating stars on hover */}
        <div className="absolute inset-0 pointer-events-none">
          <Star className="absolute top-1/4 left-1/4 w-6 h-6 text-secondary fill-secondary opacity-0 group-hover:opacity-100 group-hover:animate-[float_1s_ease-in-out_infinite] transition-opacity duration-300" style={{ animationDelay: '0s' }} />
          <Star className="absolute top-1/3 right-1/4 w-4 h-4 text-primary fill-primary opacity-0 group-hover:opacity-100 group-hover:animate-[float_1.2s_ease-in-out_infinite] transition-opacity duration-300" style={{ animationDelay: '0.2s' }} />
          <Star className="absolute bottom-1/3 left-1/3 w-5 h-5 text-secondary fill-secondary opacity-0 group-hover:opacity-100 group-hover:animate-[float_0.8s_ease-in-out_infinite] transition-opacity duration-300" style={{ animationDelay: '0.4s' }} />
        </div>
        
        <div className="absolute top-4 right-4">
          <span className={`
            px-4 py-2 rounded-full text-sm font-bold uppercase flex items-center gap-2 badge-bounce
            ${isAndroid 
              ? 'bg-[hsl(120,70%,45%)] text-foreground shadow-[0_4px_0_hsl(120,70%,30%)]' 
              : 'bg-[hsl(330,100%,65%)] text-foreground shadow-[0_4px_0_hsl(330,100%,45%)]'
            }
          `}>
            {isAndroid ? <Smartphone className="h-4 w-4" /> : <Gamepad2 className="h-4 w-4" />}
            {platform}
          </span>
        </div>
      </div>
      
      <CardContent className="p-6 bg-card">
        <h3 className="text-2xl font-extrabold mb-3 text-foreground uppercase text-stroke-sm group-hover:scale-105 transition-transform origin-left">
          {title}
        </h3>
        <p className="text-foreground/80 mb-6 font-medium leading-relaxed">
          {description}
        </p>
        
        <div className="flex gap-3">
          {downloadLink && (
            <Button 
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full font-bold uppercase yellow-shadow hover:translate-y-1 hover:shadow-none transition-all duration-150 icon-spin-hover"
              asChild
            >
              <a href={downloadLink} download>
                <Download className="mr-2 h-4 w-4 transition-transform" />
                Download APK
              </a>
            </Button>
          )}
          
          {externalLink && (
            <Button 
              className="flex-1 bg-primary text-foreground hover:bg-primary/90 rounded-full font-bold uppercase button-shadow hover:translate-y-1 hover:shadow-none transition-all duration-150 icon-spin-hover"
              asChild
            >
              <a href={externalLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4 transition-transform" />
                Play Now!
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default GameCard;
