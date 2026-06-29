import type { MouseEvent } from 'react'

const whatsappUrl = 'https://wa.me/911234567890?text=Hello%20Phoenix%20BioNaturals%20Team'

function openWhatsApp(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault()
  window.open(whatsappUrl, '_blank', 'noopener')
}

export function WhatsAppFab() {
  return (
    <button className="whatsapp-fab" onClick={openWhatsApp} aria-label="Chat on WhatsApp">
      <span>WhatsApp</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5c-4.5-4.5-11.8-4.2-16.1.8C1.4 8.2 1 13.4 3.4 17.5L2 22l4.9-1.4c3.7 1.8 8.1 1.3 11-1.6 4.5-4.5 4.2-11.8-.8-16.1Zm-1.2 14.9c-2.8 2.8-6.8 3.2-10.1 1l-.7-.4-2.9.8.8-2.8-.4-.7c-1.9-3.3-1.4-7.3 1.4-10.1 3.5-3.5 9.2-3.5 12.7 0 3.5 3.5 3.5 9.2 0 12.7Zm-5.2-3.2c-.2.5-1.1 1.1-1.4 1.2-.4.2-.8.2-1.8-.1-1-.3-2-1.1-3.6-2.4-1.3-1-2.2-2.2-2.5-3.2-.2-.6-.2-1.3 0-1.8.2-.5.9-.9 1.4-1.1.4-.1.8-.1 1.1-.1.4 0 .6 0 .9.1.2.1.5.2.8.6.3.4.8 1.2.8 1.4 0 .2 0 .5-.1.8-.1.3-.4.7-.6.9-.2.2-.5.5-.7.7-.2.2-.4.4-.3.7.1.3.5.8 1.1 1.3.7.6 1.3.9 1.8 1 .5.1.8.1 1.2-.1.4-.2.8-.4 1.1-.6.3-.2.6-.4.8-.4.2 0 .4.1.5.5.1.4.1.7 0 1.1Z"/>
      </svg>
    </button>
  )
}
