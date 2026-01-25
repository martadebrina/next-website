
import React from 'react';

const Schedule: React.FC = () => {
  const events = [
    {
      title: "Friday Gathering",
      day: "Every Friday",
      time: "6:30 PM - 8:30 PM",
      location: "VST, 6015 Walter Gage Rd",
      description: "Our core weekly meeting. We dive into the Word, share our lives, and enjoy great food. Featuring: Bible Study, Discussion, Sharing, Worship & Prayer, and Fellowship.",
      tag: "Deepen",
      color: "blue",
      activities: ["Bible Study", "Discussion", "Sharing", "Worship & Prayer", "Fellowship", "Snacks & Good Vibes"]
    },
    {
      title: "Sunday Service",
      day: "Every 2nd and 4th Sunday of the Month",
      time: "11:00 AM - 1:00 PM",
      location: "VST, 6015 Walter Gage Rd",
      description: "A time of worship and spiritual recharge. Join us for sermons, heartfelt worship, and a welcoming space for all Indonesian youth at UBC.",
      tag: "Worship",
      color: "yellow",
      activities: ["Praise & Worship", "Sermon", "Community Prayer", "Weekly Announcements", "Fellowship Time"]
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-sm font-black text-blue-700 uppercase tracking-[0.3em] mb-6">When We Gather</h2>
        <h3 className="text-5xl font-black text-slate-900 mb-8">Weekly Meetings</h3>
        <p className="text-slate-600 text-lg font-medium">
          Come as you are! Join our community at these regular meeting times to find support, growth, and good vibes.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {events.map((event, idx) => (
          <div 
            key={idx} 
            className="group bg-white rounded-[3rem] p-10 border border-blue-100 hover:border-yellow-400 transition-all hover:shadow-2xl flex flex-col h-full relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-5 ${
              event.color === 'blue' ? 'bg-blue-600' : 'bg-yellow-400'
            } group-hover:scale-150 transition-transform duration-700`}></div>
            
            <div className="relative flex flex-col h-full">
              <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-8 self-start ${
                event.color === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {event.tag}
              </span>
              
              <h4 className="text-4xl font-black text-blue-900 mb-4">{event.title}</h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-blue-700 font-black text-lg">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{event.day} @ {event.time}</span>
                </div>
                
                <div className="flex items-center gap-3 text-slate-600 font-bold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{event.location}</span>
                </div>
              </div>
              
              <p className="text-slate-500 mb-10 leading-relaxed font-medium flex-grow">
                {event.description}
              </p>

              <div className="mt-auto pt-8 border-t border-slate-50">
                <h5 className="text-xs font-black text-blue-700 uppercase tracking-widest mb-4">Highlights:</h5>
                <div className="flex flex-wrap gap-2">
                  {event.activities.map((act, i) => (
                    <span key={i} className="text-xs font-bold bg-slate-50 text-slate-500 px-3 py-1.5 rounded-xl border border-slate-100 group-hover:border-blue-100 transition-colors">
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-slate-400 text-sm font-medium">
          *Follow <a href="https://instagram.com/inext.ubc" className="text-blue-600 hover:text-yellow-600 font-black underline decoration-2 underline-offset-4">@inext.ubc</a> for room changes and event updates!
        </p>
      </div>
    </div>
  );
};

export default Schedule;
