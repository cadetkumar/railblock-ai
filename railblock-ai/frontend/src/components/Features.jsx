import { 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Cpu,
  Calendar,
  GitMerge,
  Activity,
  AlertTriangle,
  TrendingUp,

  BarChart3,
  LayoutDashboard,
  Layers,
  Sparkles,

} from 'lucide-react';
function Features(){
     const features = [
    {
      number: "01",
      title: "Unified Maintenance Data Integration",
      desc: "Integrates maintenance requirements, defects, and overdue tasks from Engineering, Traction Distribution, and Signal & Telecommunication (S&T) departments into a common planning environment.",
      highlight: "Engineering, TRD & S&T Unified",
      icon: Database,
      tag: "Data Integration"
    },
    {
      number: "02",
      title: "Intelligent Maintenance Prioritization",
      desc: "Uses AI/ML-based prioritization to rank maintenance activities according to asset criticality, task urgency, overdue status, and potential impact on asset availability.",
      highlight: "AI/ML Criticality & Urgency",
      icon: Cpu,
      tag: "AI Ranking"
    },
    {
      number: "03",
      title: "Automatic Block Scheduling",
      desc: "Automatically identifies suitable maintenance windows and generates optimized block schedules while considering operational and maintenance constraints.",
      highlight: "Constraint-Aware Optimization",
      icon: Calendar,
      tag: "Automated Engine"
    },
    {
      number: "04",
      title: "Multi-Department Coordination",
      desc: "Identifies maintenance activities from different departments that can be performed during the same or compatible maintenance window, enabling coordinated planning and better utilization of blocks.",
      highlight: "Synchronized Block Windows",
      icon: GitMerge,
      tag: "Coordination"
    },
    {
      number: "05",
      title: "Train Operation-Aware Planning",
      desc: "Considers train timetable information, corridor availability, and goods-train demand/forecast while selecting suitable maintenance windows, helping reduce interference with train operations.",
      highlight: "Timetable & Corridor Protection",
      icon: Activity,
      tag: "Traffic Protection"
    },
    {
      number: "06",
      title: "Conflict Detection",
      desc: "Detects potential conflicts between maintenance activities, departments, infrastructure sections, available blocks, and train operations before a plan is finalized.",
      highlight: "Pre-Finalization Safety Checks",
      icon: AlertTriangle,
      tag: "Conflict Prevention"
    },
    {
      number: "07",
      title: "Asset Availability Optimization",
      desc: "Evaluates maintenance schedules with the objective of minimizing asset downtime and maximizing the availability of critical railway infrastructure.",
      highlight: "Maximum Infrastructure Uptime",
      icon: TrendingUp,
      tag: "Uptime Optimization"
    },

    {
      number: "08",
      title: "Before vs After Analysis",
      desc: "Provides measurable comparison between the existing/planned baseline and the optimized schedule using indicators such as:",
      subItems: [
        "Total maintenance downtime",
        "Block utilization",
        "Number of scheduling conflicts",
        "Maintenance tasks completed",
        "Asset availability",
        "Operational disruption"
      ],
      highlight: "Quantifiable Impact Metrics",
      icon: BarChart3,
      tag: "Impact Analytics"
    },
    {
      number: "09",
      title: "Interactive Block Planning Dashboard",
      desc: "Provides a centralized dashboard for viewing maintenance tasks, block requests, priorities, conflicts, schedules, and optimization results in an easy-to-understand format.",
      highlight: "Single-Pane Operations View",
      icon: LayoutDashboard,
      tag: "Central Dashboard"
    },
    {
      number: "10",
      title: "Visual Timeline / Gantt View",
      desc: "Displays maintenance blocks and coordinated activities on a time-based visual timeline, making overlapping activities, available windows, and conflicts easy to identify.",
      highlight: "Interactive Visual Timeline",
      icon: Layers,
      tag: "Visual Timeline"
    },


  ];
    return(
        <section id="features" className="py-20 sm:py-28 bg-[#f8faf8] border-t border-gray-200/80 scroll-mt-16 w-full">
          <div className="max-w-[1500px] w-full mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
            <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0f4833]/10 border border-[#0f4833]/20 text-[#0f4833] text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
                <Sparkles className="w-4 h-4" />
                Platform Features
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-gray-950 tracking-tight mb-4 leading-tight">
                What RailBlock AI Delivers
              </h2>
              <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto font-normal">
                Intelligent planning capabilities designed to align railway maintenance operations, reduce conflicts, and improve asset availability across teams.
              </p>
              <div className="h-1.5 w-24 bg-[#0f4833] mx-auto rounded-full mt-5" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {features.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <div
                    key={feat.number}
                    className="bg-[#fcfdfc] rounded-2xl border border-gray-200/90 hover:border-[#0f4833]/50 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-md bg-[#0f4833] text-white">
                            {feat.number}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {feat.tag}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#0f4833]/10 text-[#0f4833] group-hover:bg-[#0f4833] group-hover:text-white flex items-center justify-center transition-colors duration-200">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-950 tracking-tight mb-3 group-hover:text-[#0f4833] transition-colors">
                        {feat.title}
                      </h3>

                      <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed mb-4">
                        {feat.desc}
                      </p>

                      {feat.subItems && (
                        <div className="space-y-2 mb-4 bg-white p-3.5 rounded-xl border border-gray-200/70">
                          {feat.subItems.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 font-medium">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0f4833] shrink-0 mt-2" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between text-xs">
                      <span className="text-gray-500 font-medium">Core Value:</span>
                      <span className="font-semibold text-[#0f4833] bg-[#0f4833]/10 px-2.5 py-1 rounded-md">
                        {feat.highlight}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
    )
}
export default Features;