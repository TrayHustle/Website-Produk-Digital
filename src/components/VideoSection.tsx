import { Card } from "@/components/ui/card";

const youtubeEmbedUrl = "https://www.youtube.com/embed/GV_BqXFulDs";

const VideoSection = () => {
  return (
    <section className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Lihat{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Potensi Luar Biasa
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dalam video ini kamu akan belajar menghasilkan uang dari produk digital. kamu akan mengetahui seberapa dasyatnya produk digital ini
          </p>
        </div>

        <Card className="overflow-hidden bg-gradient-card border-border/50 shadow-card">
          <div className="aspect-video bg-secondary/50 flex items-center justify-center relative">
            <iframe
              className="w-full h-full"
              src={youtubeEmbedUrl}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default VideoSection;