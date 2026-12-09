import { 
  Menu, 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Cpu,
  Calendar,
  GitMerge,
  Activity,
  AlertTriangle,
  TrendingUp,
  Clock,
  SlidersHorizontal,
  BarChart3,
  LayoutDashboard,
  Layers,
  Lightbulb,
  Sparkles,
  Check,
  Zap
} from 'lucide-react';
function Objective(){
      const objectives = [
    {
      number: "01",
      title: "Maximize Asset Availability",
      desc: "Optimize maintenance planning to reduce unnecessary asset downtime and improve the availability of critical railway infrastructure for train operations.",
      icon: TrendingUp,
      tag: "Asset Uptime"
    },
    {
      number: "02",
      title: "Enable Intelligent Maintenance Prioritization",
      desc: "Prioritize maintenance activities based on asset criticality, urgency, overdue status, and potential operational impact, ensuring critical requirements receive appropriate attention.",
      icon: Cpu,
      tag: "AI Prioritization"
    },
    {
      number: "03",
      title: "Optimize Maintenance Block Utilization",
      desc: "Make efficient use of available maintenance windows by allocating suitable tasks to appropriate blocks while reducing idle and fragmented block time.",
      icon: Calendar,
      tag: "Block Efficiency"
    },
    {
      number: "04",
      title: "Coordinate Multi-Department Maintenance",
      desc: "Enable coordinated planning of compatible maintenance activities across Engineering, Traction Distribution, and Signal & Telecommunication (S&T) departments within common or compatible maintenance windows.",
      icon: GitMerge,
      tag: "Inter-Department"
    },
    {
      number: "05",
      title: "Minimize Impact on Train Operations",
      desc: "Generate maintenance schedules while considering train movements, timetable constraints, corridor availability, and operational requirements to reduce disruption to train services.",
      icon: Activity,
      tag: "Traffic Protection"
    },
    {
      number: "06",
      title: "Automate Block Planning",
      desc: "Reduce dependence on manual planning by automatically generating feasible and optimized block schedules from maintenance requirements and operational constraints.",
      icon: Zap,
      tag: "Automation"
    },
    {
      number: "07",
      title: "Improve Maintenance Timeliness",
      desc: "Help planners schedule due and overdue maintenance activities more effectively, reducing the risk of prolonged maintenance backlogs and avoidable asset unavailability.",
      icon: Clock,
      tag: "Timeliness"
    },
    {
      number: "08",
      title: "Support Weekly and Monthly Planning",
      desc: "Provide optimized maintenance plans for both short-term weekly operations and longer-term monthly planning, enabling better resource and block coordination.",
      icon: SlidersHorizontal,
      tag: "Dual Horizon"
    },
    {
      number: "09",
      title: "Provide Data-Driven Decision Support",
      desc: "Convert maintenance and operational data into actionable recommendations, allowing planners to compare alternatives and make informed scheduling decisions.",
      icon: Lightbulb,
      tag: "Decision Support"
    },
    {
      number: "10",
      title: "Measure and Improve Planning Efficiency",
      desc: "Evaluate generated schedules using measurable indicators such as asset availability, block utilization, maintenance completion, scheduling conflicts, downtime, and operational disruption.",
      icon: BarChart3,
      tag: "Efficiency Metrics"
    }
  ];
    return(
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {objectives.map((obj) => {
              const IconComponent = obj.icon;
              return (
                <div 
                  key={obj.number}
                  className="bg-[#fcfdfc] rounded-2xl border border-gray-200/90 hover:border-[#0f4833]/50 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:shadow-md group"
                >
                  <div>
                    {/* Top Meta Line: Number + Tag + Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-md bg-[#0f4833] text-white">
                          {obj.number}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                          {obj.tag}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#0f4833]/10 text-[#0f4833] group-hover:bg-[#0f4833] group-hover:text-white flex items-center justify-center transition-colors duration-200">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-950 tracking-tight mb-3 group-hover:text-[#0f4833] transition-colors">
                      {obj.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed">
                      {obj.desc}
                    </p>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="pt-4 border-t border-gray-100 mt-5 flex items-center gap-2 text-xs font-semibold text-[#0f4833]">
                    <Check className="w-4 h-4 text-[#0f4833]" />
                    <span>Targeted Operational Impact</span>
                  </div>
                </div>
              );
            })}
          </div>
    )
}
export default Objective;