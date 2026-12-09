import React, { useEffect, useState } from 'react';
function Navbar(){
    const [activeSection, setActiveSection] = useState('features');
    const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
        return(

            
            
            
            <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
                <button 
                onClick={() => scrollToSection('features')}
                className={`relative py-2 text-[15px] font-semibold transition-colors cursor-pointer ${activeSection === 'features' ? 'text-gray-900' : 'text-gray-700 hover:text-[#0f4833]'}`}
                >
                Features
                {activeSection === 'features' && <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#0f4833] rounded-full"></span>}
                </button>
                
                <button 
                onClick={() => scrollToSection('about')}
                className={`relative py-2 text-[15px] font-medium transition-colors cursor-pointer ${activeSection === 'about' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-950'}`}
                >
                About
                {activeSection === 'about' && <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#0f4833] rounded-full"></span>}
                </button>
                
                <button 
                onClick={() => scrollToSection('objectives')}
                className={`relative py-2 text-[15px] font-medium transition-colors cursor-pointer ${activeSection === 'objectives' ? 'text-gray-900' : 'text-gray-700 hover:text-gray-950'}`}
                >
                Objectives
                {activeSection === 'objectives' && <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#0f4833] rounded-full"></span>}
                </button>
          </nav>
            )
    }
export default Navbar;