'use client'
export const Meeting = () => {
    return (
        <section
            id="meeting"
            className="max-w-3xl mx-auto px-6 py-8 space-y-10 scroll-mt-28"
        >
            {/* Heading */}
            <div className="flex items-center gap-4">
                <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-500">
                    Book a Meeting
                </h2>
            </div>

            {/* Button */}
            <button
                onClick={() => window.open("https://cal.com/asadjawed", "_blank")}
                className="w-full flex items-center justify-center gap-2 bg-neutral-900 dark:bg-neutral-100
                   text-white dark:text-neutral-900 px-4 py-3 rounded-md text-sm font-medium 
                   hover:opacity-90 transition"
            >
                Book a Meeting
            </button>

            {/* Divider */}
            <div className="h-px w-full bg-neutral-200/60 dark:bg-neutral-800/60"></div>
        </section>
    );
};
