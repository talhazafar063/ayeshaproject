# Sketch Studio (Pygame)

Standalone Python/Pygame drawing application, kept separate from the React
website in the parent folder.

## Run on Windows

Open PowerShell in `D:\Project\pygame_app`, then run:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python main.py
```

The window is resizable. Use the OS close button to exit.

## Controls

- Select Brush, Eraser, Line, Rectangle, or Circle in the left panel.
- Hold the left mouse button and drag on the white canvas.
- Pick a preset/custom color, brush size, and outline/filled shape style.
- Use Undo, Redo, Clear, Open, and Save in the top bar.
- Keyboard: Ctrl+Z undo, Ctrl+Y redo, Ctrl+S save, Ctrl+O open, Delete clear,
  E eraser, and B brush.
- Open accepts PNG/JPG/JPEG; Save writes a PNG of the canvas only.

## Run tests

```powershell
python -m unittest discover -s tests -v
```
