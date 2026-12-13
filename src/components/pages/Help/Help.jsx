import React, { useEffect, useRef, useState } from 'react'
import { FocusContext, useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import { useDispatch } from 'react-redux'
import { sidebarDisable } from '../../../redux/reducer/landingReducer.jsx'
import FocusRow from '../../reusable/FocusRow/FocusRow.jsx'
import HelpContent from './HelpContent.jsx'
import HelpContact from './HelpContact.jsx'
import HELP_CONTENT from './helpContent.js'
import '../StaticPage/StaticPage.scss'
import './Help.scss'

// Each option shows its text in the right panel (text from hellomeghalaya.in, see helpContent.js)
const HELP_ITEMS = [
  { label: 'ABOUT US', blocks: HELP_CONTENT.about },
  { label: 'TERMS OF USE', blocks: HELP_CONTENT.terms },
  { label: 'PRIVACY POLICY', blocks: HELP_CONTENT.privacy },
  { label: 'CONTACT US', contact: HELP_CONTENT.contact },
]
const SCROLL_STEP = 200

const Help = () => {
  const dispatch = useDispatch()
  const { ref, focusKey, focusSelf } = useFocusable({})
  const [active, setActive] = useState(0)
  const panelRef = useRef(null)

  useEffect(() => { dispatch(sidebarDisable()) }, [])
  useEffect(() => { focusSelf() }, [focusSelf])

  // New option: start its text from the top
  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0
  }, [active])

  // Inside the text: up/down scroll it, left goes back to the list
  const onContentArrow = (direction) => {
    if (direction === 'up' || direction === 'down') {
      if (panelRef.current) panelRef.current.scrollTop += direction === 'down' ? SCROLL_STEP : -SCROLL_STEP
      return false
    }
    return direction === 'left'
  }

  return (
    <FocusContext.Provider value={focusKey}>
      <div className="main-card help-page" style={{ marginLeft: "0" }}>
        <div className="help-menu" ref={ref}>
          <h1 className="help-title">Help</h1>
          {HELP_ITEMS.map((item, i) => (
            <FocusRow
              key={item.label}
              className={i === active ? 'help-item help-selected' : 'help-item'}
              focusedClassName="help-focused"
              onFocus={() => setActive(i)}
              onEnterPress={() => setActive(i)}
            >
              {item.label}
            </FocusRow>
          ))}
        </div>
        <div className="help-panel" ref={panelRef}>
          {HELP_ITEMS[active].contact
            ? <HelpContact key={active} contact={HELP_ITEMS[active].contact} onArrowPress={onContentArrow} />
            : <HelpContent key={active} blocks={HELP_ITEMS[active].blocks} onArrowPress={onContentArrow} />}
        </div>
      </div>
    </FocusContext.Provider>
  )
}

export default Help
