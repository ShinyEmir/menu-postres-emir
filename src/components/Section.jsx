export default function Section({ title, children, borderColor, textColor }) {
  return (
    <div className={`border-4 border-dashed rounded-[2.5rem] p-6 bg-white/40 backdrop-blur-md shadow-lg flex flex-col h-full ${borderColor}`}>

      <h2 className={`font-sweet text-4xl text-center italic mb-6 tracking-wider drop-shadow-[0_2px_0_rgba(255,255,255,0.8)] ${textColor}`}>
        {title}
      </h2>

      <div className="flex-grow flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
}