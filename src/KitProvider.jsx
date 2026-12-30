import React, { createContext, useContext, forwardRef } from 'react';

const KitContext = createContext({ namespace: 'ims-ui-kit' });

/** UI-only adapter. A host supplies its own router and photo resolver. */
export function KitProvider({ children, namespace = 'ims-ui-kit', LinkComponent, resolvePhoto }) {
  return <KitContext.Provider value={{ namespace, LinkComponent, resolvePhoto }}>{children}</KitContext.Provider>;
}

export function useKit() {
  return useContext(KitContext);
}

export const KitLink = forwardRef(function KitLink({ to, state, ...props }, ref) {
  const { LinkComponent } = useKit();
  if (LinkComponent) return <LinkComponent ref={ref} to={to} state={state} {...props} />;
  return <a ref={ref} href={typeof to === 'string' ? to : undefined} {...props} />;
});

export function readUiPreference(namespace, key) {
  try { return window.localStorage.getItem(`${namespace}:${key}`); } catch { return null; }
}

export function writeUiPreference(namespace, key, value) {
  try { window.localStorage.setItem(`${namespace}:${key}`, value); } catch { /* optional UI preference */ }
}

export function usePhoto(image) {
  const { resolvePhoto } = useKit();
  if (!image || /(^|\/)default\.(jpe?g|png)$/i.test(image)) return undefined;
  return resolvePhoto ? resolvePhoto(image) : image;
}
