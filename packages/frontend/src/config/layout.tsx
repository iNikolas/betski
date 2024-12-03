import { ReactNode } from "react";
import { ConnectProvider } from "@/app/providers/ConnectProvider/provider";
import {
  ModalsProvider,
  useModalsContext,
} from "@/app/providers/ModalProvider/provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ModalsFactory } from "@/app/components/ModalFactory";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const ModalsHandler = () => {
  const { modalName } = useModalsContext();

  return modalName ? <ModalsFactory /> : null;
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <ConnectProvider>
      <QueryClientProvider client={queryClient}>
        <ModalsProvider>
          {children}
          <ModalsHandler />
        </ModalsProvider>
      </QueryClientProvider>
    </ConnectProvider>
  );
}
