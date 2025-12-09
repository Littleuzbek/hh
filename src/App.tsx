import { ArrowUp, Heart, ShoppingCart, User, X, Menu, Home } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import uzFlag from "./assets/lgUZ.webp";
// import ruFlag from "./assets/lgRU.png";
// import krFlag from "./assets/lgKR.jpg";

function App() {
  const [open, setOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const Icon = open ? X : Menu;

  const menuItems = [
   
    { icon: ArrowUp, label: "Up", arc: "inner" },
    { icon: ShoppingCart, label: "Cart", arc: "inner" },
    { icon: Home, label: "Home", arc: "inner" },
    
    { icon: Heart, label: "Heart", arc: "outer" },
    { icon: Heart, label: "Favorites", arc: "outer" },
    { icon: User, label: "User", arc: "outer" },
  ];

  useEffect(() => {
    if (!menuRef.current) return;

    const buttons = menuRef.current.querySelectorAll<HTMLElement>('.menu-item');
    

    const innerRadius = 80;
    const outerRadius = 140;
    const startAngle = 90;    
    const endAngle = 180;     
    
   
    const innerItems: HTMLElement[] = [];
    const outerItems: HTMLElement[] = [];
    
    buttons.forEach((btn, index) => {
      if (index < 3) innerItems.push(btn);
      else outerItems.push(btn);
    });
    
    
    innerItems.forEach((btn, index) => {
      const angle = startAngle + (index * (endAngle - startAngle) / (innerItems.length - 1));
      const radian = (angle * Math.PI) / 180;
      const x = Math.cos(radian) * innerRadius;
      const y = -Math.sin(radian) * innerRadius;
      
      btn.style.setProperty('--x', `${x}px`);
      btn.style.setProperty('--y', `${y}px`);
    });
    
   
    outerItems.forEach((btn, index) => {
      const angle = startAngle + (index * (endAngle - startAngle) / (outerItems.length - 1));
      const radian = (angle * Math.PI) / 180;
      const x = Math.cos(radian) * outerRadius;
      const y = -Math.sin(radian) * outerRadius;
      
      btn.style.setProperty('--x', `${x}px`);
      btn.style.setProperty('--y', `${y}px`);
    });
  }, [open]);

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="inset-0 bg-black/40 absolute"></div>
      
      <div ref={menuRef} className="fixed bottom-4 right-4">
     
        {menuItems.map((item, index) => {
          const ItemIcon = item.icon;
          const isOuter = item.arc === "outer";
          
          return (
            <button
              key={index}
              className={`menu-item ${isOuter ? 'size-11' : 'size-12'} bg-red-500 hover:bg-red-600 rounded-full grid place-items-center absolute shadow-lg`}
              style={{
                transform: open ? 'translate(var(--x), var(--y)) scale(1)' : 'translate(0, 0) scale(0)',
                opacity: open ? 1 : 0,
                transition: 'all 0.3s ease-out',
                transitionDelay: open ? `${index * 0.05}s` : '0s',
                pointerEvents: open ? 'auto' : 'none',
              }}
            >
              {index === 3 ? 
              <img src={uzFlag} alt="" className='size-6 text-white' />
              :
              <ItemIcon className={`${isOuter ? 'size-5' : 'size-6'} text-white`} />
              }
            </button>
          );
        })}

       
        <button
          className="size-14 bg-red-500 hover:bg-red-600 rounded-full grid place-items-center relative z-10 shadow-xl transition-transform hover:scale-110"
          onClick={() => setOpen(!open)}
        >
          <Icon className="size-7 text-white" />
        </button>
      </div>

      <style>{`
        .menu-item {
          --x: 0px;
          --y: 0px;
        }
      `}</style>
    </div>
  );
}

export default App;