function Footer(){
    return(
        <footer className="w-full bg-[#0a271c] text-white py-12 px-4 sm:px-8 lg:px-12 xl:px-16">
            <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="flex items-center gap-2.5">
                <span className="inline-flex w-8 h-8 rounded-full overflow-hidden border border-white/20 shadow-sm bg-white shrink-0">
                    <img
                        src="/logo.jpeg"
                        alt="RailBlock AI logo"
                        className="w-full h-full object-cover object-[50%_32%] scale-[1.9] origin-center"
                    />
                </span>
                <span className="font-bold text-xl tracking-tight">RailBlock AI</span>
            </div>
            <p className="text-sm text-emerald-200/80">
             Railway Operations Intelligence
            </p>
            <p className="text-xs text-emerald-200/60">
                © {new Date().getFullYear()} RailBlock AI. All rights reserved.
            </p>
            </div>
      </footer>
    )
}
export default Footer;