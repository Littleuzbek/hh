import { ArrowUp, Heart, House, ListFilter, ShoppingCart, User, X } from "lucide-react";
import uzFlag from "./assets/lgUZ.webp";
// import ruFlag from "./assets/lgRU.png";
// import krFlag from "./assets/lgKR.jpg";
import { useState } from "react";

function App() {
  const [open, setOpen] = useState<boolean>(false);
  const Icon = open ? X : ListFilter;

  return (
    <div className="w-screen h-screen ">
      <div className="inset-px bg-black/40 absolute"></div>
      <div
        className="size-[50px] bg-[red] rounded-full grid place-items-center absolute bottom-[10px] right-[10px] mobileList"
        onClick={() => setOpen(!open)}
      >
        <Icon className="size-[50%]" />

        {open &&
          <>
            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute">
              <ArrowUp className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute">
              <ShoppingCart className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute">
              <House className="size-[60%]" />
            </div>

            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute">
              <img src={uzFlag} className="size-[60%]" />
            </div>
            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute bottom-[6.5rem] right-[6.5rem]">
              <Heart className="size-[60%] " />
            </div>
            <div className="size-[50px] bg-[red] rounded-full grid place-items-center absolute  right-[8rem]">
              <User className="size-[60%]" />
            </div>
          </>
        }
      </div>
    </div>
  );
}

export default App;
