import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import KeyboardDisplay from './KeyboardDisplay'
import Congrats from './Congrats'

export default function Trainer({ lesson = null, variant = 'fr', compact = false }) {
  const { t, i18n } = useTranslation()
  const uiLang = i18n.language

  // only support course-type here
  const sequence = (lesson && lesson.type === 'course') ? lesson.steps : []
  const [index, setIndex] = useState(parseInt(localStorage.getItem(`azerty_course_index`) || '0', 10) || 0)
  const [running, setRunning] = useState(false)
  const [count, setCount] = useState(0)
  const [errors, setErrors] = useState(0)
  const [showCongrats, setShowCongrats] = useState(false)
  const [finished, setFinished] = useState(false)

  const step = sequence[index] || null
  const target = step ? step.key : ''

  useEffect(() => {
    // reset counts when step changes
    setCount(0)
    setErrors(0)
    setRunning(false)
    // save progress
    localStorage.setItem(`azerty_course_index`, String(index))
  }, [index])

  useEffect(() => {
    const onKey = (e) => {
      if(!running || !step) return
      let k = e.key
      if(k.length === 1 && k.match(/[a-zA-ZéèàçÉÈÀÇùÙ]/)) k = k.toUpperCase()
      if(k === target || k === (target && target.toUpperCase())) {
        setCount(c => {
          const nc = c + 1
          if(nc >= (step.reps || 6)) {
            // completed this step
            setShowCongrats(true)
            // after short delay move to next
            setTimeout(() => {
              setShowCongrats(false)
              if(index + 1 < sequence.length) {
                setIndex(i => i + 1)
              } else {
                setFinished(true)
              }
            }, 1500)
          }
          return nc
        })
      } else {
        setErrors(e2 => e2 + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [running, step, target, index, sequence.length])

  function startPractice() {
    setRunning(true)
    // small UX: focus user attention
  }
  function resetCourse() {
    if(confirm(uiLang === 'fr' ? 'Réinitialiser le cours ?' : 'Reset the course?')) {
      setIndex(0); setCount(0); setErrors(0); setFinished(false)
      localStorage.removeItem('azerty_course_index')
    }
  }

  if(!lesson) return <div className={compact ? '' : 'card'}>No lesson provided.</div>

  if(finished) {
    return (
      <div className={compact ? '' : 'card'}>
        <h3>{ lesson.title[uiLang] || lesson.title.en }</h3>
        <p>{ uiLang === 'fr' ? 'Félicitations ! Vous avez terminé le cours débutant.' : 'Congratulations! You finished the beginner course.' }</p>
        <p style={{fontSize:18}}>🏁 🎉 🎖️</p>
        <div style={{marginTop:12}}>
          <button onClick={resetCourse} style={{marginRight:8}}>{ uiLang === 'fr' ? 'Recommencer' : 'Restart' }</button>
        </div>
      </div>
    )
  }

  return (
    <div className={compact ? '' : 'card'}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <strong>{ lesson.title[uiLang] || lesson.title.en }</strong>
          <div style={{color:'#6b7280',fontSize:13}}>{ lesson.desc[uiLang] || lesson.desc.en }</div>
        </div>
        <div className="actions">
          {!running ? <button onClick={startPractice}>{ uiLang === 'fr' ? 'Commencer' : 'Start' }</button> : <button onClick={()=>setRunning(false)}>{ uiLang === 'fr' ? 'Arrêter' : 'Stop' }</button>}
          <button onClick={resetCourse} style={{background:'#e6edf6',color:'#0b3b66'}}>Reset</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        <div style={{fontSize:18,marginBottom:6}}>{ uiLang === 'fr' ? 'Étape' : 'Step' } {index + 1} / {sequence.length}</div>

        {step && (
          <>
            <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
              <div style={{minWidth:280,flex:1}}>
                <div style={{fontSize:28,fontWeight:800,marginBottom:6}}>{step.key}</div>
                <div style={{color:'#374151',marginBottom:8}}>{ step.hints && (step.hints[uiLang] || step.hints.en) }</div>
                <div style={{display:'flex',gap:10,alignItems:'center',marginTop:8}}>
                  <div><strong>{count}</strong> / {step.reps} { uiLang === 'fr' ? 'مطلوب' : 'required' }</div>
                  <div style={{color:'#ef4444'}}><strong>{errors}</strong> { uiLang === 'fr' ? 'أخطاء' : 'errors' }</div>
                </div>
                <div style={{marginTop:10,fontSize:13,color:'#6b7280'}}>
                  { uiLang === 'fr' ? 'اضغط المفتاح المستهدف عدة مرات حتى تتم المهمة.' : 'Press the target key repeatedly until the step is completed.' }
                </div>
              </div>

              <div style={{flex:1,minWidth:300}}>
                <KeyboardDisplay highlight={step.key} handEmoji={'👉'} />
              </div>
            </div>
          </>
        )}
      </div>

      { showCongrats && <Congrats message={ uiLang === 'fr' ? 'Bravo !' : 'Well done!' } sub={ uiLang === 'fr' ? `Vous avez complété ${step.key}` : `You completed ${step.key}` } onClose={()=>setShowCongrats(false)} /> }
    </div>
  )
}