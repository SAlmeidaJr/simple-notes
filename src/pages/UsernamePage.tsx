import { invoke } from "@tauri-apps/api/core";
import { TextLoop } from "@/components/ui/text-loop";
import { Button } from "../components/ui/button";
import { Undo2, Plus } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Kbd } from "../components/ui/kbd";

function greeting({ name }: { name: String }) {
  invoke<void>("greet", { name });
}

export default function UsernamePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  const handleEnterConfirmation = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Enter") {
      greeting({ name });
    }
  };

  return (
    <div>
      <div className="flex flex-1 p-15 gap-2 justify-center items-center">
        <TextLoop
          className="overflow-y-clip text-4xl"
          transition={{
            type: "spring",
            stiffness: 900,
            damping: 80,
            mass: 10,
          }}
          variants={{
            initial: {
              y: 20,
              rotateX: 90,
              opacity: 0,
              filter: "blur(4px)",
            },
            animate: {
              y: 0,
              rotateX: 0,
              opacity: 1,
              filter: "blur(0px)",
            },
            exit: {
              y: -20,
              rotateX: -90,
              opacity: 0,
              filter: "blur(4px)",
            },
          }}
        >
          <span>Hello!</span>
          <span>Olá!</span>
          <span>你好!</span>
          <span>Bonjour!</span>
        </TextLoop>

        <motion.div
          animate={{
            width: isOpen ? "300px" : "98px",
          }}
          initial={false}
        >
          <div className="overflow-hidden p-2">
            {!isOpen ? (
              <div className="flex space-x-2">
                <Button
                  variant={"ghost"}
                  onClick={() => {
                    setIsOpen(true);
                  }}
                  className="border-2 border-dashed text-2xlrelative flex h-9 w-9 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                >
                  <Plus />
                </Button>
              </div>
            ) : (
              <div className="flex space-x-2 items-center">
                <div className="flex relative w-full flex-row items-center border-2 border-dashed p-0.5 rounded-2xl">
                  <input
                    className="text-2xl w-full rounded-lg bg-transparent p-2 text-zinc-900 placeholder-zinc-500 focus:outline-hidden"
                    autoFocus
                    placeholder="Name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                    }}
                    onKeyDown={handleEnterConfirmation}
                  />
                  <div className="absolute right-1 top-0 flex h-full items-center justify-center"></div>
                  <Button onClick={() => setIsOpen(false)} variant={"ghost"}>
                    <Undo2 color="#272838" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
      {isOpen ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground text-sm pointer-events-none select-none">
            Press{" "}
            <Kbd>
              <Kbd>Enter ⏎</Kbd>
            </Kbd>{" "}
            to confirm nickname
          </p>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
