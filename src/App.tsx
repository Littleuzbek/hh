import {
  ArrowUp,
  Heart,
  House,
  ListFilter,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import uzFlag from "./assets/lgUZ.webp";
// import ruFlag from "./assets/lgRU.png";
// import krFlag from "./assets/lgKR.jpg";
import { useState } from "react";

function App() {
  const [open, setOpen] = useState<boolean>(false);
  const Icon = open ? X : ListFilter;

  return (
    <div className="w-screen h-screen ">
      {open && <div className="inset-px bg-black/40 absolute" onClick={() => setOpen(false)}></div>}
      <div
        className="size-[50px] bg-[rosybrown] rounded-full grid place-items-center absolute bottom-[10px] right-[10px] mobileList"
        onClick={() => setOpen(!open)}
      >
        <Icon className="size-[50%] text-white" />

        {open && (
          <>
            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <ArrowUp className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <ShoppingCart className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <House className="size-[60%]" />
            </div>

            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <img src={uzFlag} className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <Heart className="size-[60%] " />
            </div>
            <div className="size-[50px] bg-[rosybrown] text-white rounded-full grid place-items-center absolute">
              <User className="size-[60%]" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
