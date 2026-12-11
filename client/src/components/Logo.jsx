export default function Logo({ className = 'h-11 w-11' }) {
  return <img src="/logo.png" alt="" className={`${className} object-contain`} />;
}
