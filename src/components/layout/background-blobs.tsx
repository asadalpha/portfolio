// export const BackgroundBlobs = () => (
//   <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
//     <div className="absolute top-0 left-[-10%] w-96 h-96 bg-neutral-200 dark:bg-neutral-800/50 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-[80px] opacity-70 animate-blob" />
//     <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-neutral-200 dark:bg-neutral-800/50 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-[80px] opacity-70 animate-blob animation-delay-2000" />
//     <div className="absolute -bottom-32 left-[20%] w-96 h-96 bg-neutral-200 dark:bg-neutral-800/50 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-[80px] opacity-70 animate-blob animation-delay-4000" />
//   </div>
// );

export const BackgroundBlobs = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    {/* Blob 1 */}
    <div className="absolute top-[-10%] left-[-10%] w-[32rem] h-[32rem] 
        bg-gradient-to-br from-indigo-300/40 via-purple-300/30 to-pink-300/40
        dark:from-indigo-600/20 dark:via-purple-600/20 dark:to-pink-600/20
        rounded-full opacity-60 blur-[100px] animate-blob" />

    {/* Blob 2 */}
    <div className="absolute top-[30%] right-[-10%] w-[28rem] h-[28rem] 
        bg-gradient-to-br from-blue-300/40 via-cyan-300/30 to-teal-300/40
        dark:from-blue-600/20 dark:via-cyan-600/20 dark:to-teal-600/20
        rounded-full opacity-60 blur-[100px] animate-blob animation-delay-2000" />

    {/* Blob 3 */}
    <div className="absolute bottom-[-20%] left-[20%] w-[30rem] h-[30rem] 
        bg-gradient-to-br from-rose-300/40 via-orange-300/30 to-amber-300/40
        dark:from-rose-600/20 dark:via-orange-600/20 dark:to-amber-600/20
        rounded-full opacity-60 blur-[100px] animate-blob animation-delay-4000" />
  </div>
);
