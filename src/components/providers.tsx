import SocketContextProvider from "@/contexts/socketio";
import Preloader from "./preloader";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";

import { TooltipProvider } from "./ui/tooltip";

import { GameContextProvider } from "@/contexts/game-context";
import MotionPreferences from "./motion-preferences";
import { LocaleProvider } from "./i18n/locale-provider";
import type { Locale } from "@/lib/i18n";

export const Providers = ({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) => {
  return <ThemeProvider
    attribute="class"
    defaultTheme="dark"
    disableTransitionOnChange
  >
    <LocaleProvider locale={locale}>
      <MotionPreferences>
        <Preloader>
          <SocketContextProvider>
            <GameContextProvider>
              <TooltipProvider>
                {children}
              </TooltipProvider>
            </GameContextProvider>
            <Toaster />
          </SocketContextProvider>
        </Preloader>
      </MotionPreferences>
    </LocaleProvider>
  </ThemeProvider>;
};
