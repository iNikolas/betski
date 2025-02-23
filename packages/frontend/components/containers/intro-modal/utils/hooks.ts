import React from "react";

import { showIntroModalDelayMs } from "@/config/constants";
import { useProfileQueryData } from "@/utils/hooks/queries";

import {
  useEmailValueStore,
  useFirstShowStore,
  useNameValueStore,
} from "../store";
import { usePrivy } from "@privy-io/react-auth";

export function useShow({ isSuccess }: { isSuccess: boolean }) {
  const [show, setShow] = React.useState(false);

  const { authenticated } = usePrivy();
  const { firstShow, firstShowChanged } = useFirstShowStore();
  const { valueChanged: emailChanged } = useEmailValueStore();
  const { valueChanged: nameChanged } = useNameValueStore();

  const { data, isLoading } = useProfileQueryData();

  const profileDataRef = React.useRef(data);

  React.useEffect(() => {
    let timer: NodeJS.Timeout;

    if (firstShow && !isLoading && authenticated) {
      timer = setTimeout(() => {
        if (!profileDataRef.current?.email || !profileDataRef.current?.name) {
          setShow(true);
          return;
        }

        firstShowChanged(false);
      }, showIntroModalDelayMs);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [authenticated, firstShow, firstShowChanged, isLoading]);

  React.useLayoutEffect(() => {
    profileDataRef.current = data;
  }, [data]);

  React.useEffect(() => {
    if (isSuccess) {
      setShow(false);
      firstShowChanged(false);
    }
  }, [firstShowChanged, isSuccess, setShow]);

  React.useEffect(() => {
    if (!show) {
      emailChanged("");
      nameChanged("");
    }
  }, [emailChanged, nameChanged, show]);

  return [show, setShow] as const;
}

export function usePrefillForm(show: boolean) {
  const { valueChanged: emailChanged } = useEmailValueStore();
  const { valueChanged: nameChanged } = useNameValueStore();

  const { data } = useProfileQueryData();

  React.useEffect(() => {
    if (show) {
      emailChanged(data?.email ?? "");
      nameChanged(data?.name ?? "");
    }
  }, [data, emailChanged, nameChanged, show]);
}
