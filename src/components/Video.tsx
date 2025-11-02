import React from "react";

const Video = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-accent via-background to-muted rounded-xl shadow-card mx-auto max-w-3xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Welcome to <span className="text-primary">Aasan Academy</span>
        </h2>
        <p className="text-lg text-muted-foreground">
          Watch our quick intro to see how we help you crack CUET, CLAT, and Hotel Management exams!
        </p>
      </div>
      <div className="flex justify-center">
        <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-lg bg-background">
          <video
            controls
            poster="/VideoPoster.jpg"  // ✅ from public folder
            className="w-full h-auto"
          >
            <source src="/Video.mp4" type="video/mp4" /> {/* ✅ from public folder */}
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Video;
