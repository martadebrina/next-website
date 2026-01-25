
import React from 'react';

const Mission: React.FC = () => {
  const pillars = [
    {
      title: "Growing Together in Christ",
      description: "We come together to worship God and be shaped by His Word.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Serve with Purpose",
      description: "As God leads us, we desire to serve others and reflect Christ’s love on campus and beyond.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      title: "Friendships & Family",
      description: "In God’s love, we find friendship, support, and a home away from home.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="flex flex-col lg:flex-row gap-20 items-center">
        <div className="lg:w-1/2">
          <h2 className="text-sm font-black text-blue-700 uppercase tracking-[0.3em] mb-6">Who We Are</h2>
          <h3 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
            Building the next generation of <span className="text-blue-700 underline decoration-yellow-400 decoration-8 underline-offset-4">Faith Leaders.</span>
          </h3>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
            NEXT @UBC is an Indonesian Christian youth community at UBC. We gather to seek God through worship, the Word, and fellowship. We walk through life together, supporting one another and growing as a family in Christ.
          </p>
          
          <div className="space-y-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center transition-all group-hover:bg-yellow-400 group-hover:text-blue-900 group-hover:shadow-xl shadow-blue-100">
                  {pillar.icon}
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">{pillar.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-medium">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500 ring-8 ring-blue-50">
            <img 
              src="./goodvibes.jpeg" 
              alt="NEXT UBC Community" 
              className="w-full h-auto"
            />
          </div>
          
          {/* Background Decorative Shapes - The yellow "thing" in the back */}
          <div className="absolute -top-12 -right-12 w-80 h-80 bg-yellow-400 rounded-full blur-[80px] -z-10 opacity-50 animate-pulse"></div>
          <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-blue-400 rounded-full blur-[100px] -z-10 opacity-30"></div>
          
          {/* Playful Floating "Good Vibes" Badge - Now Yellow and Bouncy */}
          <div className="absolute -top-10 left-10 bg-yellow-400 shadow-2xl shadow-yellow-400/30 px-6 py-4 rounded-2xl animate-bounce hidden md:block z-20 border-2 border-white">
            <div className="flex items-center">
              <span className="text-2xl mr-2">😊</span>
              <span className="font-black text-blue-900 uppercase text-xs tracking-tighter">Good Vibes Only</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;
