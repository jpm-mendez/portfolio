import { isTouchDevice } from './touchDevice'

// A mailto link depends on the visitor's mail app and can silently do nothing
// on a computer, so computers get Gmail compose in a new tab. Phones keep mailto.
export const mailLink = (email: string) =>
  isTouchDevice()
    ? { href: `mailto:${email}` }
    : {
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
        target: '_blank',
        rel: 'noreferrer',
      }
