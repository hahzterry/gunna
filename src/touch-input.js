// Independent ownership prevents a second thumb from stealing movement,
// look, or a held action. The module is free of DOM dependencies for testing.
export function touchPreferred() {
  return matchMedia('(pointer: coarse)').matches ||
    (navigator.maxTouchPoints > 0 && matchMedia('(max-width: 1024px)').matches)
}

export class TouchPointers {
  constructor() { this.points = new Map() }
  hasAction(action) { return [...this.points.values()].some(p=>p.action===action) }
  begin(id, action, x, y) {
    if (this.points.has(id) || this.hasAction(action)) return false
    this.points.set(id,{action,x,y})
    return true
  }
  move(id, x, y, radius=34) {
    const p=this.points.get(id)
    if (!p) return null
    const dx=x-p.x,dy=y-p.y
    if(p.action==='move') {
      const distance=Math.hypot(dx,dy)
      const strength=Math.min(1,Math.max(0,(distance-4)/Math.max(1,radius-4)))
      return {action:p.action,x:distance ? dx/distance*strength : 0,z:distance ? -dy/distance*strength : 0}
    }
    if(p.action==='fire'||p.action==='look') {
      p.x=x;p.y=y
    }
    return {action:p.action,dx,dy}
  }
  end(id) {
    const p=this.points.get(id)
    this.points.delete(id)
    return p
  }
  clear() { this.points.clear() }
}
