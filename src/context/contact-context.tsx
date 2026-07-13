"use client";

import { createContext, useCallback, useContext, useState } from "react";

type ContactCtx = {
  open: boolean;
  openContact: () => void;
  closeContact: () => void;
};

const ContactContext = createContext<ContactCtx>({
  open: false,
  openContact: () => {},
  closeContact: () => {},
});

export function useContact() {
  return useContext(ContactContext);
}

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openContact = useCallback(() => setOpen(true), []);
  const closeContact = useCallback(() => setOpen(false), []);

  return (
    <ContactContext.Provider value={{ open, openContact, closeContact }}>
      {children}
    </ContactContext.Provider>
  );
}
