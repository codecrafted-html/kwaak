import GameCard from "./GameCard";
import desertQuestImage from "@/assets/desert-quest.webp";
import robloxGameImage from "@/assets/roblox-game.png";

const GamesSection = () => {
  return (
    <section id="games" className="py-20 px-4 bg-[hsl(180,85%,55%)] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-[hsl(45,100%,60%)] rounded-full opacity-60 blob" />
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-[hsl(330,100%,65%)] rounded-full opacity-60 blob" style={{ animationDelay: '-2s' }} />
      <div className="absolute top-1/2 left-5 w-12 h-12 bg-[hsl(270,100%,65%)] rounded-full opacity-60 blob" style={{ animationDelay: '-4s' }} />
      
      {/* Polka dots */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-[15%] left-[20%] w-6 h-6 bg-foreground rounded-full" />
        <div className="absolute top-[70%] right-[30%] w-8 h-8 bg-foreground rounded-full" />
        <div className="absolute top-[40%] right-[10%] w-6 h-6 bg-foreground rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-foreground text-stroke uppercase drop-shadow-lg">
            Our Games
          </h2>
          <p className="text-xl text-foreground/90 max-w-2xl mx-auto font-semibold">
            Experience adventure across platforms! From mobile to Roblox, 
            our games bring excitement to millions of players worldwide! 🌟
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <GameCard
            title="Desert Quest"
            description="Embark on an epic adventure through ancient deserts! Run, jump, and collect treasures while avoiding obstacles in this thrilling endless runner!"
            image={desertQuestImage}
            platform="Android"
            downloadLink="/Desert_Quest_1.0.apk"
          />
          
          <GameCard
            title="Adventure World"
            description="Join thousands of players in our immersive Roblox universe! Build, explore, and conquer challenges with friends in this multiplayer experience!"
            image={robloxGameImage}
            platform="Roblox"
            externalLink="https://www.roblox.com"
          />
        </div>
      </div>
    </section>
  );
};

export default GamesSection;
