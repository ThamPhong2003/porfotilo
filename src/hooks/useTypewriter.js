import { useState, useEffect, useRef } from 'react'

export default function useTypewriter(words, speed = 90, deleteSpeed = 50, pause = 2000) {
  const [text, setText] = useState('')
  const stateRef = useRef({ wi: 0, ci: 0, deleting: false })

  useEffect(() => {
    let timer
    const loop = () => {
      const state = stateRef.current
      const word = words[state.wi]
      if (!state.deleting) {
        state.ci++
        setText(word.slice(0, state.ci))
        if (state.ci >= word.length) {
          state.deleting = true
          timer = setTimeout(loop, pause)
        } else {
          timer = setTimeout(loop, speed)
        }
      } else {
        state.ci--
        setText(word.slice(0, state.ci))
        if (state.ci <= 0) {
          state.deleting = false
          state.wi = (state.wi + 1) % words.length
          timer = setTimeout(loop, speed)
        } else {
          timer = setTimeout(loop, deleteSpeed)
        }
      }
    }
    timer = setTimeout(loop, speed)
    return () => clearTimeout(timer)
  }, []) // eslint-disable-line

  return text
}
