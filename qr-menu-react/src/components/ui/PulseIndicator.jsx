
export default function PulseIndicator() {
  return (
    <span className="relative flex h-3 w-3">
      {/*
         We use Tailwind's arbitrary animation utility to
         call the keyframe we just defined in globals.css
        */}
      <span
        className="absolute inline-flex h-full w-full rounded-full 
                   bg-(--color-primary) opacity-75 
                   animate-[pulse-ring_1.5s_infinite]">


      </span>
  <span className="relative inline-flex rounded-full h-3 w-3 bg-(--color-primary)"></span>
    </span>);

}