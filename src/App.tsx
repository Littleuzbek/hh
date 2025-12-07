import { ArrowUp } from "lucide-react";
// import { useState } from "react";

function App() {
  // const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="w-screen h-screen ">
      <div className="inset-px bg-black/40 absolute"></div>
      <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[10px] right-[10px]">
        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[4rem]">
          <ArrowUp className="size-full" />
        </div>
        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[3.5rem] right-[3.5rem]">
          <ArrowUp className="size-full" />
        </div>
        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute right-[4rem]">
          <ArrowUp className="size-full" />
        </div>

        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[8rem] right-[1rem]">
          <ArrowUp className="size-full" />
        </div>
        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[6.5rem] right-[6.5rem]">
          <ArrowUp className="size-full" />
        </div>
        <div className="w-[50px] h-[50px] bg-[red] rounded-full absolute bottom-[1rem] right-[8rem]">
          <ArrowUp className="size-full" />
        </div>
      </div>
    </div>
  );
}

export default App;
