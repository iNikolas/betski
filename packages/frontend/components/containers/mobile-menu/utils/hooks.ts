import React from "react";

import { useNavbarOpenStore } from "../../header/store";
import { usePathname } from "next/navigation";

export function useHandleClose() {
  const { open, stateToggled } = useNavbarOpenStore();
  const pathnameRef = React.useRef("");
  const pathname = usePathname();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        stateToggled();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, stateToggled]);

  React.useEffect(() => {
    if (open && pathnameRef.current && pathname !== pathnameRef.current) {
      stateToggled();
    }

    pathnameRef.current = pathname;
  }, [open, pathname, stateToggled]);
}
