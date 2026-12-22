import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Circle,
  Eraser,
  Pencil,
  Redo2,
  Square,
  Trash2,
  Undo2,
} from 'lucide-react'

const STORAGE_KEY = 'marketplay-freehand-drawing-v1'
const DEFAULT_COLOR = '#000000'
const DEFAULT_SIZE = 3
const INITIAL_SAVE_MESSAGE =
  'Your drawing saves in this browser when you finish a stroke.'
const SHAPE_TOOLS = ['line', 'rectangle', 'ellipse', 'circle']
const PRESET_COLORS = [
  { name: 'Black', value: '#000000' },
  { name: 'Red', value: '#e53935' },
  { name: 'Blue', value: '#2563eb' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Yellow', value: '#facc15' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Purple', value: '#9333ea' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Brown', value: '#8b5e3c' },
  { name: 'White', value: '#ffffff' },
]

function isNormalizedPoint(point) {
  return (
    point !== null &&
    typeof point === 'object' &&
    Number.isFinite(point.x) &&
    Number.isFinite(point.y) &&
    point.x >= 0 &&
    point.x <= 1 &&
    point.y >= 0 &&
    point.y <= 1
  )
}

function isDrawingAction(action) {
  if (action?.type === 'clear') return true
  if (!action || typeof action !== 'object') return false

  const validStyle =
    typeof action.color === 'string' &&
    /^#[\da-f]{6}$/i.test(action.color) &&
    Number.isFinite(action.size) &&
    action.size >= 1 &&
    action.size <= 32

  if (action.type === 'freehand') {
    return (
      validStyle &&
      Array.isArray(action.points) &&
      action.points.length > 0 &&
      action.points.every(isNormalizedPoint)
    )
  }

  return (
    validStyle &&
    SHAPE_TOOLS.includes(action.type) &&
    isNormalizedPoint(action.start) &&
    isNormalizedPoint(action.end)
  )
}

function loadSavedDrawing() {
  try {
    const savedDrawing = window.localStorage.getItem(STORAGE_KEY)
    if (!savedDrawing) {
      return { actions: [], message: INITIAL_SAVE_MESSAGE, redo: [] }
    }

    const parsedDrawing = JSON.parse(savedDrawing)
    if (Array.isArray(parsedDrawing)) {
      if (!parsedDrawing.every(
        (stroke) =>
          Array.isArray(stroke) &&
          stroke.length > 0 &&
          stroke.every(isNormalizedPoint),
      )) {
        throw new Error('The saved drawing has an invalid format.')
      }

      return {
        actions: parsedDrawing.map((points) => ({
          color: DEFAULT_COLOR,
          points,
          size: DEFAULT_SIZE,
          type: 'freehand',
        })),
        message: 'Saved drawing restored from this browser.',
        redo: [],
      }
    }

    if (
      parsedDrawing?.version !== 2 ||
      !Array.isArray(parsedDrawing.actions) ||
      !Array.isArray(parsedDrawing.redo) ||
      !parsedDrawing.actions.every(isDrawingAction) ||
      !parsedDrawing.redo.every(isDrawingAction)
    ) {
      throw new Error('The saved drawing has an invalid format.')
    }

    return {
      actions: parsedDrawing.actions,
      message: 'Saved drawing restored from this browser.',
      redo: parsedDrawing.redo,
    }
  } catch (error) {
    console.error('Unable to load the saved drawing.', error)
    return {
      actions: [],
      message: 'Could not load the saved drawing from this browser.',
      redo: [],
    }
  }
}

function drawAction(context, action, width, height) {
  if (action.type === 'clear') {
    context.clearRect(0, 0, width, height)
    return
  }

  context.beginPath()
  context.lineWidth = action.size
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = action.color
  context.fillStyle = action.color

  if (action.type === 'freehand') {
    const firstPoint = action.points[0]
    context.moveTo(firstPoint.x * width, firstPoint.y * height)

    if (action.points.length === 1) {
      context.arc(
        firstPoint.x * width,
        firstPoint.y * height,
        action.size / 2,
        0,
        Math.PI * 2,
      )
      context.fill()
      return
    }

    for (let index = 1; index < action.points.length; index += 1) {
      const point = action.points[index]
      context.lineTo(point.x * width, point.y * height)
    }
    context.stroke()
    return
  }

  const startX = action.start.x * width
  const startY = action.start.y * height
  const endX = action.end.x * width
  const endY = action.end.y * height

  if (action.type === 'line') {
    context.moveTo(startX, startY)
    context.lineTo(endX, endY)
    context.stroke()
    return
  }

  if (action.type === 'rectangle') {
    context.strokeRect(startX, startY, endX - startX, endY - startY)
    return
  }

  if (action.type === 'circle') {
    context.arc(
      startX,
      startY,
      Math.hypot(endX - startX, endY - startY),
      0,
      Math.PI * 2,
    )
    context.stroke()
    return
  }

  context.ellipse(
    (startX + endX) / 2,
    (startY + endY) / 2,
    Math.abs(endX - startX) / 2,
    Math.abs(endY - startY) / 2,
    0,
    0,
    Math.PI * 2,
  )
  context.stroke()
}

function redrawCanvas(canvas, actions, activeAction) {
  const bounds = canvas.getBoundingClientRect()
  if (bounds.width === 0 || bounds.height === 0) return true

  const pixelRatio = window.devicePixelRatio || 1
  const pixelWidth = Math.round(bounds.width * pixelRatio)
  const pixelHeight = Math.round(bounds.height * pixelRatio)
  if (canvas.width !== pixelWidth) canvas.width = pixelWidth
  if (canvas.height !== pixelHeight) canvas.height = pixelHeight

  const context = canvas.getContext('2d')
  if (!context) return false

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, bounds.width, bounds.height)

  for (const action of actions) {
    drawAction(context, action, bounds.width, bounds.height)
  }
  if (activeAction) {
    drawAction(context, activeAction, bounds.width, bounds.height)
  }
  return true
}

function DrawingToolButton({ active, icon: Icon, label, onClick }) {
  return (
    <button
      aria-label={label}
      aria-pressed={active}
      className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-bold transition ${
        active
          ? 'border-violet-200 bg-violet-50 text-violet-700'
          : 'border-transparent bg-white text-slate-600 hover:border-slate-200 hover:text-slate-900'
      }`}
      onClick={onClick}
      type="button"
    >
      <Icon aria-hidden="true" size={16} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  )
}

function FreehandCanvas() {
  const [initialDrawing] = useState(loadSavedDrawing)
  const canvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const activeActionRef = useRef(null)
  const actionsRef = useRef(initialDrawing.actions)
  const redoRef = useRef(initialDrawing.redo)
  const [actions, setActions] = useState(initialDrawing.actions)
  const [redoActions, setRedoActions] = useState(initialDrawing.redo)
  const [activeTool, setActiveTool] = useState('freehand')
  const [color, setColor] = useState(DEFAULT_COLOR)
  const [brushSize, setBrushSize] = useState(DEFAULT_SIZE)
  const [saveMessage, setSaveMessage] = useState(initialDrawing.message)
  const isPresetColor = PRESET_COLORS.some(
    (preset) => preset.value === color.toLowerCase(),
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    function resizeCanvas() {
      if (!redrawCanvas(canvas, actionsRef.current, activeActionRef.current)) {
        setSaveMessage('This browser could not create a drawing surface.')
      }
    }

    const resizeObserver = new ResizeObserver(resizeCanvas)
    resizeObserver.observe(canvas)
    resizeCanvas()

    return () => resizeObserver.disconnect()
  }, [])

  function redrawCurrentCanvas(nextActions = actionsRef.current, activeAction = activeActionRef.current) {
    const canvas = canvasRef.current
    if (canvas && !redrawCanvas(canvas, nextActions, activeAction)) {
      setSaveMessage('This browser could not create a drawing surface.')
    }
  }

  function saveHistory(nextActions, nextRedo, message) {
    actionsRef.current = nextActions
    redoRef.current = nextRedo
    setActions(nextActions)
    setRedoActions(nextRedo)
    redrawCurrentCanvas(nextActions)

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ actions: nextActions, redo: nextRedo, version: 2 }),
      )
      setSaveMessage(message)
    } catch (error) {
      console.error('Unable to save the drawing.', error)
      setSaveMessage('Drawing is visible, but could not be saved in this browser.')
    }
  }

  function selectColor(nextColor) {
    setColor(nextColor)
    setActiveTool((tool) => (tool === 'eraser' ? 'freehand' : tool))
  }

  function getCanvasPoint(event) {
    const canvas = canvasRef.current
    const bounds = canvas.getBoundingClientRect()
    const x = Math.min(Math.max(event.clientX - bounds.left, 0), bounds.width)
    const y = Math.min(Math.max(event.clientY - bounds.top, 0), bounds.height)

    return { x: x / bounds.width, y: y / bounds.height }
  }

  function drawSegment(from, to, strokeColor, size) {
    const canvas = canvasRef.current
    const bounds = canvas.getBoundingClientRect()
    const context = canvas.getContext('2d')
    if (!context) return

    context.beginPath()
    context.lineWidth = size
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = strokeColor
    context.moveTo(from.x * bounds.width, from.y * bounds.height)
    context.lineTo(to.x * bounds.width, to.y * bounds.height)
    context.stroke()
  }

  function drawDot(point, strokeColor, size) {
    const canvas = canvasRef.current
    const bounds = canvas.getBoundingClientRect()
    const context = canvas.getContext('2d')
    if (!context) return

    context.beginPath()
    context.fillStyle = strokeColor
    context.arc(
      point.x * bounds.width,
      point.y * bounds.height,
      size / 2,
      0,
      Math.PI * 2,
    )
    context.fill()
  }

  function startDrawing(event) {
    if (event.button !== 0) return
    event.preventDefault()

    const point = getCanvasPoint(event)
    isDrawingRef.current = true

    if (SHAPE_TOOLS.includes(activeTool)) {
      activeActionRef.current = {
        color,
        end: point,
        size: brushSize,
        start: point,
        type: activeTool,
      }
      redrawCurrentCanvas()
      return
    }

    const strokeColor = activeTool === 'eraser' ? '#ffffff' : color
    activeActionRef.current = {
      color: strokeColor,
      points: [point],
      size: brushSize,
      type: 'freehand',
    }
    drawDot(point, strokeColor, brushSize)
  }

  function continueDrawing(event) {
    if (!isDrawingRef.current) return
    if ((event.buttons & 1) !== 1) {
      finishDrawing()
      return
    }

    const activeAction = activeActionRef.current
    const nextPoint = getCanvasPoint(event)

    if (activeAction.type === 'freehand') {
      const points = activeAction.points
      drawSegment(
        points[points.length - 1],
        nextPoint,
        activeAction.color,
        activeAction.size,
      )
      points.push(nextPoint)
      return
    }

    activeAction.end = nextPoint
    redrawCurrentCanvas(actionsRef.current, activeAction)
  }

  function finishDrawing(event) {
    if (event && event.button !== 0) return
    if (!isDrawingRef.current) return

    isDrawingRef.current = false
    const completedAction = activeActionRef.current
    activeActionRef.current = null
    if (!completedAction) return

    saveHistory(
      [...actionsRef.current, completedAction],
      [],
      'Drawing saved in this browser.',
    )
  }

  function undo() {
    if (actionsRef.current.length === 0) return
    saveHistory(
      actionsRef.current.slice(0, -1),
      [...redoRef.current, actionsRef.current[actionsRef.current.length - 1]],
      'Last action undone.',
    )
  }

  function redo() {
    if (redoRef.current.length === 0) return
    const nextRedo = [...redoRef.current]
    const restoredAction = nextRedo.pop()
    saveHistory(
      [...actionsRef.current, restoredAction],
      nextRedo,
      'Action restored.',
    )
  }

  function clearCanvas() {
    if (actionsRef.current.at(-1)?.type === 'clear') return
    saveHistory(
      [...actionsRef.current, { type: 'clear' }],
      [],
      'Canvas cleared. Use Undo to restore it.',
    )
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.28)]">
      <div
        aria-label="Drawing toolbar"
        className="space-y-4 border-b border-slate-100 bg-slate-50/80 px-4 py-4 sm:px-6"
        role="toolbar"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div aria-label="Drawing tools" className="flex flex-wrap gap-1" role="group">
            <DrawingToolButton
              active={activeTool === 'freehand'}
              icon={Pencil}
              label="Pen"
              onClick={() => setActiveTool('freehand')}
            />
            <DrawingToolButton
              active={activeTool === 'eraser'}
              icon={Eraser}
              label="Eraser"
              onClick={() => setActiveTool('eraser')}
            />
            <DrawingToolButton
              active={activeTool === 'rectangle'}
              icon={Square}
              label="Rectangle"
              onClick={() => setActiveTool('rectangle')}
            />
            <DrawingToolButton
              active={activeTool === 'line'}
              icon={ArrowUpRight}
              label="Line"
              onClick={() => setActiveTool('line')}
            />
            <DrawingToolButton
              active={activeTool === 'ellipse'}
              icon={Circle}
              label="Ellipse"
              onClick={() => setActiveTool('ellipse')}
            />
            <DrawingToolButton
              active={activeTool === 'circle'}
              icon={Circle}
              label="Circle"
              onClick={() => setActiveTool('circle')}
            />
          </div>

          <div aria-label="Drawing history" className="flex gap-1" role="group">
            <button
              aria-label="Undo"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-transparent bg-white px-3 text-xs font-bold text-slate-600 transition enabled:hover:border-slate-200 enabled:hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={actions.length === 0}
              onClick={undo}
              type="button"
            >
              <Undo2 aria-hidden="true" size={16} />
              <span className="hidden sm:inline">Undo</span>
            </button>
            <button
              aria-label="Redo"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-transparent bg-white px-3 text-xs font-bold text-slate-600 transition enabled:hover:border-slate-200 enabled:hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={redoActions.length === 0}
              onClick={redo}
              type="button"
            >
              <Redo2 aria-hidden="true" size={16} />
              <span className="hidden sm:inline">Redo</span>
            </button>
            <button
              aria-label="Clear canvas"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-transparent bg-white px-3 text-xs font-bold text-rose-600 transition enabled:hover:border-rose-100 enabled:hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
              disabled={actions.length === 0 || actions.at(-1)?.type === 'clear'}
              onClick={clearCanvas}
              type="button"
            >
              <Trash2 aria-hidden="true" size={16} />
              <span className="hidden sm:inline">Clear</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 border-t border-slate-200/70 pt-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div
              aria-label="Color palette"
              className="flex flex-wrap items-center gap-2.5"
              role="group"
            >
              <span className="mr-1 text-xs font-semibold text-slate-600">
                Colors
              </span>
              {PRESET_COLORS.map((preset) => {
                const selected = color.toLowerCase() === preset.value

                return (
                  <button
                    aria-label={`${preset.name} color`}
                    aria-pressed={selected}
                    className={`size-7 rounded-full border transition hover:scale-110 ${
                      selected
                        ? 'border-violet-600 ring-2 ring-violet-600 ring-offset-2'
                        : 'border-slate-200'
                    }`}
                    key={preset.name}
                    onClick={() => selectColor(preset.value)}
                    style={{ backgroundColor: preset.value }}
                    title={preset.name}
                    type="button"
                  />
                )
              })}
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span>Custom</span>
              <input
                aria-label="Drawing color"
                className={`size-8 cursor-pointer rounded-lg border bg-white p-1 ${
                  isPresetColor
                    ? 'border-slate-200'
                    : 'border-violet-600 ring-2 ring-violet-600 ring-offset-2'
                }`}
                onChange={(event) => selectColor(event.target.value)}
                type="color"
                value={color}
              />
            </label>
          </div>

          <label className="flex min-w-[190px] max-w-sm items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="whitespace-nowrap">Brush size</span>
            <input
              aria-label="Brush size"
              className="h-1.5 w-full cursor-pointer accent-violet-600"
              max="32"
              min="1"
              onChange={(event) => setBrushSize(Number(event.target.value))}
              type="range"
              value={brushSize}
            />
            <span className="w-8 text-right tabular-nums">{brushSize}px</span>
          </label>
        </div>
      </div>

      <div className="bg-white p-3 sm:p-5">
        <canvas
          aria-label="White drawing canvas. Use the selected tool and hold the left mouse button to draw."
          className="block h-[min(62vh,560px)] min-h-[320px] w-full cursor-crosshair touch-none rounded-xl bg-white"
          onContextMenu={(event) => event.preventDefault()}
          onMouseDown={startDrawing}
          onMouseLeave={() => finishDrawing()}
          onMouseMove={continueDrawing}
          onMouseUp={finishDrawing}
          ref={canvasRef}
          role="img"
        >
          Your browser does not support canvas drawing.
        </canvas>
      </div>

      <div className="flex flex-col gap-1 border-t border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p aria-live="polite" className="text-xs text-slate-500" role="status">
          {saveMessage}
        </p>
        <p className="text-xs font-medium text-slate-400">
          {actions.length} {actions.length === 1 ? 'history step' : 'history steps'}
        </p>
      </div>
    </div>
  )
}

export default FreehandCanvas
