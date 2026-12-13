import React from 'react'
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation'

// A remote-focusable row/button: OK key or click runs onEnterPress; onFocus is optional
const FocusRow = ({ className, focusedClassName, onEnterPress, onFocus, children }) => {
  const { ref, focused } = useFocusable({ onEnterPress, onFocus })
  return (
    <div ref={ref} className={focused ? `${className} ${focusedClassName}` : className} onClick={onEnterPress}>
      {children}
    </div>
  )
}

export default FocusRow
