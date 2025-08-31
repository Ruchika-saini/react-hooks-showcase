import { useEffect, useRef } from 'react'

// Calls callback every `delay` ms; pass null to stop.
export default function useInterval(callback, delay) {
  const savedCb = useRef(callback)
  useEffect(() => { savedCb.current = callback }, [callback])

  useEffect(() => {
    if (delay == null) return
    const id = setInterval(() => savedCb.current(), delay)
    return () => clearInterval(id) // cleanup on unmount or delay change
  }, [delay])
}
