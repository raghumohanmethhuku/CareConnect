import React from "react";
import Navbar from "../components/Navbar";
import WelcomeCard from "../components/WelcomeCard";
import SOSCard from "../components/SOSCard";
import ServiceCard from "../components/ServiceCard";

function Dashboard(){
  return(
  <>
    <Navbar/>
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-red-50">
          <div className="max-w-7xl mx-auto p-8">
                <WelcomeCard />
                  <SOSCard />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                     <ServiceCard icon="📍" title="Live Location "path="/location" description="Share your current location." iconbg="bg-blue-100"/>
                     <ServiceCard icon="🏥" title="Nearby Hospitals" path="/hospitals" description="Find hospitals near you."  iconbg="bg-green-100"/>
                     <ServiceCard icon="📞"  title="Emergency Contacts" path="/emergency-contacts" description="Manage your emergency contacts." iconbg="bg-purple-100"/>
                     <ServiceCard icon="🤖" title="AI Assistant" path= "/ai-health-assistant" description="Ask health questions, first aid, medicines and natural remedies." iconbg="bg-yellow-100"/>
                  </div>
            </div>
       </div>
  </>
  )
}
export default Dashboard