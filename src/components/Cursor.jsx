import useCursor from '../hooks/useCursor'
import styles from './Cursor.module.css'

export default function Cursor() {
  const { dotRef, ringRef, isHovering } = useCursor()

  return (
    <>
      <div ref={dotRef} className={`${styles.dot} ${isHovering ? styles.hovering : ''}`} />
      <div ref={ringRef} className={`${styles.ring} ${isHovering ? styles.hovering : ''}`} />
    </>
  )
}

