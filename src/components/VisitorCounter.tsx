import { useEffect, useState } from "react";

const VisitorCounter = () => {
  const [visitorNumber, setVisitorNumber] = useState<number>(0);

  useEffect(() => {
    // Check if user already counted in this session
    const sessionCounted = sessionStorage.getItem("visitorCounted");
    
    // Get current count from localStorage
    const stored = localStorage.getItem("visitorCount");
    let count = stored ? parseInt(stored) : Math.floor(Math.random() * 10000) + 5000;
    
    // Only increment if not counted in this session
    if (!sessionCounted) {
      count += 1;
      localStorage.setItem("visitorCount", count.toString());
      sessionStorage.setItem("visitorCounted", "true");
    }
    
    setVisitorNumber(count);
  }, []);

  return (
    <div className="text-center py-6">
      <p className="text-secondary text-sm tracking-wide">
        You are visitor #{visitorNumber.toLocaleString()}
      </p>
    </div>
  );
};

export default VisitorCounter;
