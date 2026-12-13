import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import mailIcon from '../../../assets/images/icon_help_mail.svg'
import whatsappIcon from '../../../assets/images/icon_help_whatsapp.svg'

// Contact us: email and WhatsApp cards with coloured icon tiles, then support hours
const HelpContact = ({ contact, onArrowPress }) => {
  const { ref } = useFocusable({ onArrowPress })
  const card = (icon, tileClass, item) => (
    <div className="help-contact-card">
      <div className={`help-contact-tile ${tileClass}`}><img src={icon} alt="" /></div>
      <div className="help-contact-text">
        <p className="help-contact-label">{item.label}</p>
        <p className="help-contact-value">{item.value}</p>
      </div>
    </div>
  )
  return (
    <div ref={ref} className="content help-contact">
      <h3 className="sub-title">{contact.title}</h3>
      {card(mailIcon, 'help-contact-tile-mail', contact.email)}
      {card(whatsappIcon, 'help-contact-tile-whatsapp', contact.whatsapp)}
      <p className="help-contact-hours">{contact.hours}</p>
    </div>
  )
}

export default HelpContact
