import {ShieldCheck} from "lucide-react";
function About(){
    return(
          <section id="about" className="py-20 sm:py-28 bg-[#fbfdfc] border-t border-gray-200/80 scroll-mt-16 w-full">
        <div className="max-w-[1500px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0f4833]/10 border border-[#0f4833]/20 text-[#0f4833] text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <ShieldCheck className="w-4 h-4" />
              Platform Overview
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-gray-950 tracking-tight mb-4 leading-tight">
              About RailBlock AI
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto font-normal">
              Intelligent decision support and cross-departmental coordination for Indian Railways maintenance planning.
            </p>
            <div className="h-1.5 w-24 bg-[#0f4833] mx-auto rounded-full mt-5" />
          </div>

          {/* Detailed Paragraphs Layout */}
          <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-6 sm:p-10 lg:p-12 space-y-6 text-gray-700 leading-relaxed text-base sm:text-[17px]">
            <p className="text-gray-950 font-semibold text-lg sm:text-xl leading-relaxed">
              AI-Powered Automatic Block Planning is an intelligent decision-support platform developed to improve the planning and coordination of railway maintenance activities across Engineering, Traction Distribution, and Signal &amp; Telecommunication (S&amp;T) departments.
            </p>

            <p>
              Railway maintenance activities require carefully planned blocks and disconnections so that essential infrastructure work can be carried out safely while maintaining efficient train operations. Our system brings together relevant maintenance requirements, asset condition and criticality, task urgency, block availability, and operational constraints to support data-driven and coordinated block planning.
            </p>

            <p>
              Using AI/ML-based prioritization and optimization techniques, the platform identifies maintenance activities that require attention, evaluates compatible tasks that can be coordinated within common maintenance windows, and generates optimized block schedules. The system is designed to support both weekly and monthly maintenance planning, helping planners make better use of available maintenance windows.
            </p>

            <p>
              The primary objective is to maximize asset availability, reduce inefficient or fragmented block utilization, minimize conflicts between maintenance activities and train operations, and ensure that critical maintenance work is appropriately prioritized.
            </p>

            <div className="bg-[#0f4833]/5 p-5 sm:p-6 rounded-xl border-l-4 border-[#0f4833] text-gray-800 text-sm sm:text-base leading-relaxed">
              Rather than replacing existing railway applications, the platform is envisioned as an intelligent optimization and decision-support layer that can work with existing railway data and operational systems. It aims to transform maintenance planning from a predominantly manual and fragmented process into a coordinated, data-driven, and optimization-oriented workflow.
            </div>
          </div>

        </div>
      </section>
    )
}
export default About;