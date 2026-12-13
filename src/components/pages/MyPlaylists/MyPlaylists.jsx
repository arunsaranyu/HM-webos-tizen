import React, { useEffect } from 'react'
import { FocusContext, useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { sidebarDisable } from '../../../redux/reducer/landingReducer.jsx'
import FocusRow from '../../reusable/FocusRow/FocusRow.jsx'
import '../Help/Help.scss'

// Placeholder: load and show the user's playlists here
const MyPlaylists = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { ref, focusKey, focusSelf } = useFocusable({})

  useEffect(() => { dispatch(sidebarDisable()) }, [])
  useEffect(() => { focusSelf() }, [focusSelf])

  return (
    <FocusContext.Provider value={focusKey}>
      <div className="main-card help-page" style={{ marginLeft: "0" }}>
        <div className="help-menu" ref={ref}>
          <h1 className="help-title">My Playlists</h1>
          <p className="help-item">You have no playlists yet.</p>
          <FocusRow className="help-item" focusedClassName="help-focused" onEnterPress={() => navigate(-1)}>BACK</FocusRow>
        </div>
      </div>
    </FocusContext.Provider>
  )
}

export default MyPlaylists
