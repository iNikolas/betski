import React from "react";

import { showIntroModalDelayMs } from "@/config/constants";
import { useProfileQueryData } from "@/utils/hooks/queries";

import { useEmailValueStore, useNameValueStore } from "../store";

export function useShow({ isSuccess }: { isSuccess: boolean }) {
  const [show, setShow] = React.useState(false);
  const [firstShow, setFirstShow] = React.useState(false);

  const { data } = useProfileQueryData();

  const profileDataRef = React.useRef(data);

  React.useEffect(() => {
    setFirstShow(!!data);
  }, [data]);

  React.useEffect(() => {
    let timer: NodeJS.Timeout;

    if (
      firstShow &&
      (!profileDataRef.current?.email || !profileDataRef.current.name)
    ) {
      timer = setTimeout(() => {
        setShow(true);
      }, showIntroModalDelayMs);
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [firstShow]);

  React.useLayoutEffect(() => {
    profileDataRef.current = data;
  }, [data]);

  React.useEffect(() => {
    if (isSuccess) {
      setShow(false);
    }
  }, [isSuccess, setShow]);

  return [show, setShow] as const;
}

export function usePrefillForm() {
  const { valueChanged: emailChanged } = useEmailValueStore();
  const { valueChanged: nameChanged } = useNameValueStore();

  const { data } = useProfileQueryData();

  React.useEffect(() => {
    emailChanged(data?.email ?? "");
    nameChanged(data?.name ?? "");
  }, [data, emailChanged, nameChanged]);
}
