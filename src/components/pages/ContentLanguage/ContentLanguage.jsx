import React, { useEffect, useState } from 'react'
import { FocusContext, useFocusable } from '@noriginmedia/norigin-spatial-navigation'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { sidebarDisable } from '../../../redux/reducer/landingReducer.jsx'
import FocusRow from '../../reusable/FocusRow/FocusRow.jsx'
import './ContentLanguage.scss'

// Languages on the page; replace with the API list when it is available
const LANGUAGES = ['English', 'Hindi', 'Khasi', 'Garo', 'Pnar-Jaintia']
const STORAGE_KEY = 'content_languages'

const readSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (Array.isArray(saved)) return saved
  } catch (e) { /* ignore */ }
  return LANGUAGES // default: all selected
}

const ContentLanguage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { ref, focusKey, focusSelf } = useFocusable({})
  const [selected, setSelected] = useState(readSaved)
  const allSelected = selected.length === LANGUAGES.length

  useEffect(() => { dispatch(sidebarDisable()) }, [])
  useEffect(() => { focusSelf() }, [focusSelf])

  const toggle = (lang) =>
    setSelected((prev) => (prev.includes(lang) ? prev.filter((l) => l !== lang) : LANGUAGES.filter((l) => prev.includes(l) || l === lang)))
  const toggleAll = () => setSelected(allSelected ? [] : LANGUAGES)

  const save = () => {
    if (selected.length === 0) return // at least one language must stay selected
    // TODO: send `selected` to the API when available
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selected))
    navigate(-1)
  }

  const box = (on) => <span className={on ? 'cl-box cl-checked' : 'cl-box'} />

  return (
    <FocusContext.Provider value={focusKey}>
      <div className="main-card cl-page" style={{ marginLeft: "0" }}>
        <h1 className="cl-title">Content Language</h1>
        <div className="cl-panel" ref={ref}>
          <p className="cl-subtitle">Select Language</p>
          <FocusRow className="cl-option" focusedClassName="cl-focused" onEnterPress={toggleAll}>
            {box(allSelected)}Select All
          </FocusRow>
          {LANGUAGES.map((lang) => (
            <FocusRow key={lang} className="cl-option" focusedClassName="cl-focused" onEnterPress={() => toggle(lang)}>
              {box(selected.includes(lang))}{lang}
            </FocusRow>
          ))}
          <div className="cl-actions">
            <FocusRow className="cl-button" focusedClassName="cl-focused" onEnterPress={save}>SAVE</FocusRow>
            <FocusRow className="cl-button" focusedClassName="cl-focused" onEnterPress={() => navigate(-1)}>BACK</FocusRow>
          </div>
        </div>
      </div>
    </FocusContext.Provider>
  )
}

export default ContentLanguage
