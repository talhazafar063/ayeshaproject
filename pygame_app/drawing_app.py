from pathlib import Path
import math

import pygame


WINDOW_SIZE = (1280, 840)
MINIMUM_WINDOW_SIZE = (1000, 720)
TOP_BAR_HEIGHT = 64
SIDEBAR_WIDTH = 210
WHITE = (255, 255, 255)
INK = (25, 28, 38)
MUTED = (112, 119, 135)
BACKGROUND = (244, 246, 250)
PANEL_BORDER = (226, 230, 238)
ACCENT = (112, 83, 238)
MAX_HISTORY = 30
MAX_BRUSH_SIZE = 32

PALETTE = (
    ("Black", (0, 0, 0)),
    ("Red", (229, 57, 53)),
    ("Blue", (37, 99, 235)),
    ("Green", (22, 163, 74)),
    ("Yellow", (250, 204, 21)),
    ("Orange", (249, 115, 22)),
    ("Purple", (147, 51, 234)),
    ("Pink", (236, 72, 153)),
    ("Brown", (139, 94, 60)),
    ("White", WHITE),
)

TOOL_LABELS = {
    "brush": "Brush",
    "eraser": "Eraser",
    "line": "Line",
    "rectangle": "Rectangle",
    "circle": "Circle",
}

SHAPE_TOOLS = {"line", "rectangle", "circle"}
SUPPORTED_IMAGE_TYPES = {".png", ".jpg", ".jpeg"}


def scale_image_to_fit(image, target_size):
    """Scale an image to fit inside a canvas without changing its aspect ratio."""
    target_width, target_height = target_size
    image_width, image_height = image.get_size()
    scale = min(target_width / image_width, target_height / image_height)
    scaled_size = (
        max(1, round(image_width * scale)),
        max(1, round(image_height * scale)),
    )
    return pygame.transform.smoothscale(image, scaled_size)


class DrawingApp:
    def __init__(
        self,
        window_size=WINDOW_SIZE,
        open_file_dialog=None,
        save_file_dialog=None,
        custom_color_dialog=None,
        confirm_clear=None,
    ):
        pygame.init()
        pygame.display.set_caption("Sketch Studio")
        self.screen = pygame.display.set_mode(window_size, pygame.RESIZABLE)
        self.clock = pygame.time.Clock()

        self.font = pygame.font.SysFont("segoeui", 15)
        self.small_font = pygame.font.SysFont("segoeui", 12)
        self.bold_font = pygame.font.SysFont("segoeui", 17, bold=True)
        self.title_font = pygame.font.SysFont("segoeui", 20, bold=True)

        self.canvas = pygame.Surface((1, 1))
        self.canvas.fill(WHITE)
        self.canvas_rect = pygame.Rect(0, 0, 1, 1)
        self.sidebar_rect = pygame.Rect(0, TOP_BAR_HEIGHT, SIDEBAR_WIDTH, 1)
        self.header_buttons = {}
        self.tool_buttons = {}
        self.palette_buttons = {}
        self.size_buttons = {}
        self.shape_mode_buttons = {}
        self.slider_rect = pygame.Rect(0, 0, 1, 1)
        self.custom_color_button = pygame.Rect(0, 0, 1, 1)

        self.active_tool = "brush"
        self.current_color = (0, 0, 0)
        self.brush_size = 4
        self.filled_shapes = False
        self.undo_stack = []
        self.redo_stack = []
        self.current_action = None
        self.slider_dragging = False
        self.running = True
        self.status_message = "Ready. Choose a tool and draw on the canvas."

        self.open_file_dialog = open_file_dialog or self._choose_open_path
        self.save_file_dialog = save_file_dialog or self._choose_save_path
        self.custom_color_dialog = custom_color_dialog or self._choose_custom_color
        self.confirm_clear = confirm_clear or self._confirm_clear

        self._update_layout(self.screen.get_size())

    def _update_layout(self, size):
        self.window_width, self.window_height = size
        self.sidebar_rect = pygame.Rect(
            0, TOP_BAR_HEIGHT, SIDEBAR_WIDTH, self.window_height - TOP_BAR_HEIGHT
        )

        canvas_left = SIDEBAR_WIDTH + 28
        canvas_top = TOP_BAR_HEIGHT + 26
        canvas_width = max(180, self.window_width - canvas_left - 28)
        canvas_height = max(180, self.window_height - canvas_top - 28)
        new_canvas_size = (canvas_width, canvas_height)
        if self.canvas.get_size() != new_canvas_size:
            resized_canvas = pygame.Surface(new_canvas_size)
            resized_canvas.fill(WHITE)
            resized_canvas.blit(self.canvas, (0, 0))
            self.canvas = resized_canvas
        self.canvas_rect = pygame.Rect(canvas_left, canvas_top, *new_canvas_size)

        button_width = 82
        button_height = 44
        gap = 8
        start_x = 16
        start_y = TOP_BAR_HEIGHT + 42
        self.tool_buttons = {}
        for index, tool in enumerate(TOOL_LABELS):
            column = index % 2
            row = index // 2
            self.tool_buttons[tool] = pygame.Rect(
                start_x + column * (button_width + gap),
                start_y + row * (button_height + 8),
                button_width,
                button_height,
            )

        self.slider_rect = pygame.Rect(20, TOP_BAR_HEIGHT + 238, 170, 8)
        size_y = TOP_BAR_HEIGHT + 264
        self.size_buttons = {
            "Small": (pygame.Rect(18, size_y, 52, 28), 3),
            "Medium": (pygame.Rect(77, size_y, 60, 28), 8),
            "Large": (pygame.Rect(144, size_y, 52, 28), 16),
        }

        shape_y = TOP_BAR_HEIGHT + 330
        self.shape_mode_buttons = {
            "Outline": pygame.Rect(18, shape_y, 83, 28),
            "Filled": pygame.Rect(108, shape_y, 88, 28),
        }

        palette_start_y = TOP_BAR_HEIGHT + 400
        self.palette_buttons = {}
        for index, (name, _) in enumerate(PALETTE):
            column = index % 5
            row = index // 5
            self.palette_buttons[name] = pygame.Rect(
                18 + column * 35,
                palette_start_y + row * 37,
                27,
                27,
            )
        self.custom_color_button = pygame.Rect(
            18, palette_start_y + 83, 178, 32
        )

        button_specs = (
            ("open", "Open", 76),
            ("save", "Save", 76),
            ("undo", "Undo", 76),
            ("redo", "Redo", 76),
            ("clear", "Clear", 82),
        )
        button_gap = 8
        total_width = sum(width for _, _, width in button_specs)
        total_width += button_gap * (len(button_specs) - 1)
        button_x = self.window_width - total_width - 20
        self.header_buttons = {}
        for key, _, width in button_specs:
            self.header_buttons[key] = pygame.Rect(button_x, 14, width, 36)
            button_x += width + button_gap

    def _draw_text(self, text, position, color=INK, font=None, surface=None):
        target = surface or self.screen
        rendered = (font or self.font).render(str(text), True, color)
        target.blit(rendered, position)
        return rendered.get_rect(topleft=position)

    def _draw_button(self, rect, label, active=False, disabled=False, font=None):
        hovered = rect.collidepoint(pygame.mouse.get_pos()) and not disabled
        if disabled:
            fill = (244, 245, 248)
            text_color = (166, 171, 183)
        elif active:
            fill = (239, 235, 255)
            text_color = ACCENT
        elif hovered:
            fill = (246, 247, 251)
            text_color = INK
        else:
            fill = WHITE
            text_color = MUTED

        pygame.draw.rect(self.screen, fill, rect, border_radius=8)
        border_color = ACCENT if active else PANEL_BORDER
        pygame.draw.rect(self.screen, border_color, rect, 1, border_radius=8)
        text_surface = (font or self.font).render(label, True, text_color)
        text_rect = text_surface.get_rect(center=rect.center)
        self.screen.blit(text_surface, text_rect)

    def _draw_sidebar(self):
        pygame.draw.rect(self.screen, WHITE, self.sidebar_rect)
        pygame.draw.line(
            self.screen,
            PANEL_BORDER,
            (SIDEBAR_WIDTH - 1, TOP_BAR_HEIGHT),
            (SIDEBAR_WIDTH - 1, self.window_height),
        )

        left = 18
        self._draw_text(
            "TOOLS", (left, TOP_BAR_HEIGHT + 16), MUTED, self.small_font
        )
        for tool, rect in self.tool_buttons.items():
            self._draw_button(
                rect,
                TOOL_LABELS[tool],
                active=self.active_tool == tool,
                font=self.small_font,
            )

        size_label_y = TOP_BAR_HEIGHT + 216
        self._draw_text("BRUSH SIZE", (left, size_label_y), MUTED, self.small_font)
        pygame.draw.rect(self.screen, PANEL_BORDER, self.slider_rect, border_radius=5)
        ratio = (self.brush_size - 1) / (MAX_BRUSH_SIZE - 1)
        handle_x = self.slider_rect.left + round(ratio * self.slider_rect.width)
        pygame.draw.circle(
            self.screen, ACCENT, (handle_x, self.slider_rect.centery), 8
        )
        self._draw_text(
            f"{self.brush_size}px",
            (self.slider_rect.right - 32, self.slider_rect.top - 21),
            INK,
            self.small_font,
        )

        for label, (rect, size) in self.size_buttons.items():
            self._draw_button(
                rect,
                label,
                active=self.brush_size == size,
                font=self.small_font,
            )

        shape_label_y = TOP_BAR_HEIGHT + 306
        self._draw_text("SHAPE STYLE", (left, shape_label_y), MUTED, self.small_font)
        for label, rect in self.shape_mode_buttons.items():
            self._draw_button(
                rect,
                label,
                active=self.filled_shapes == (label == "Filled"),
                font=self.small_font,
            )

        palette_label_y = TOP_BAR_HEIGHT + 375
        self._draw_text("COLORS", (left, palette_label_y), MUTED, self.small_font)
        for name, rect in self.palette_buttons.items():
            color = dict(PALETTE)[name]
            pygame.draw.circle(self.screen, color, rect.center, rect.width // 2)
            border = ACCENT if color == self.current_color else PANEL_BORDER
            border_width = 3 if color == self.current_color else 1
            pygame.draw.circle(
                self.screen, border, rect.center, rect.width // 2, border_width
            )

        self._draw_button(
            self.custom_color_button,
            "Custom color...",
            font=self.small_font,
        )
        indicator_y = self.custom_color_button.bottom + 18
        pygame.draw.circle(self.screen, self.current_color, (31, indicator_y + 8), 8)
        pygame.draw.circle(
            self.screen, PANEL_BORDER, (31, indicator_y + 8), 8, 1
        )
        self._draw_text(
            "Current color",
            (47, indicator_y),
            MUTED,
            self.small_font,
        )
        self._draw_text(
            "#{:02X}{:02X}{:02X}".format(*self.current_color),
            (47, indicator_y + 15),
            INK,
            self.small_font,
        )

    def draw(self):
        self.screen.fill(BACKGROUND)
        pygame.draw.rect(
            self.screen, WHITE, pygame.Rect(0, 0, self.window_width, TOP_BAR_HEIGHT)
        )
        pygame.draw.line(
            self.screen,
            PANEL_BORDER,
            (0, TOP_BAR_HEIGHT - 1),
            (self.window_width, TOP_BAR_HEIGHT - 1),
        )
        self._draw_text("Sketch Studio", (20, 19), INK, self.title_font)
        self._draw_text(
            f"Tool: {TOOL_LABELS[self.active_tool]}",
            (SIDEBAR_WIDTH + 28, 23),
            MUTED,
            self.small_font,
        )

        action_labels = {
            "open": "Open",
            "save": "Save",
            "undo": "Undo",
            "redo": "Redo",
            "clear": "Clear",
        }
        for key, rect in self.header_buttons.items():
            disabled = (
                (key == "undo" and not self.undo_stack)
                or (key == "redo" and not self.redo_stack)
            )
            self._draw_button(
                rect,
                action_labels[key],
                disabled=disabled,
                font=self.small_font,
            )

        self._draw_sidebar()
        pygame.draw.rect(
            self.screen,
            (231, 234, 241),
            self.canvas_rect.inflate(2, 2),
            border_radius=7,
        )

        visible_canvas = self.canvas
        if self.current_action and self.current_action["tool"] in SHAPE_TOOLS:
            visible_canvas = self.canvas.copy()
            self._apply_action(visible_canvas, self.current_action)
        self.screen.blit(visible_canvas, self.canvas_rect.topleft)
        pygame.draw.rect(
            self.screen, PANEL_BORDER, self.canvas_rect, 1, border_radius=6
        )

        self._draw_text(
            self.status_message,
            (SIDEBAR_WIDTH + 28, self.window_height - 22),
            MUTED,
            self.small_font,
        )
        pygame.display.flip()

    def _set_brush_size_from_x(self, x_position):
        relative_x = max(
            0, min(self.slider_rect.width, x_position - self.slider_rect.left)
        )
        ratio = relative_x / self.slider_rect.width
        self.brush_size = max(
            1, min(MAX_BRUSH_SIZE, round(1 + ratio * (MAX_BRUSH_SIZE - 1)))
        )

    def _local_canvas_point(self, screen_point):
        x = screen_point[0] - self.canvas_rect.left
        y = screen_point[1] - self.canvas_rect.top
        return (
            max(0, min(self.canvas.get_width() - 1, x)),
            max(0, min(self.canvas.get_height() - 1, y)),
        )

    def _handle_left_click(self, position):
        for key, rect in self.header_buttons.items():
            if rect.collidepoint(position):
                {
                    "open": self.open_drawing,
                    "save": self.save_drawing,
                    "undo": self.undo,
                    "redo": self.redo,
                    "clear": self.clear_canvas,
                }[key]()
                return

        for tool, rect in self.tool_buttons.items():
            if rect.collidepoint(position):
                self.active_tool = tool
                self.status_message = f"{TOOL_LABELS[tool]} selected."
                return

        for name, rect in self.palette_buttons.items():
            if rect.collidepoint(position):
                self.current_color = dict(PALETTE)[name]
                self.status_message = f"{name} selected."
                return

        if self.custom_color_button.collidepoint(position):
            try:
                selected = self.custom_color_dialog(self.current_color)
            except OSError as error:
                self.status_message = f"Color picker failed: {error}"
                return
            if selected:
                try:
                    color = pygame.Color(selected)
                    self.current_color = (color.r, color.g, color.b)
                    self.status_message = "Custom color selected."
                except ValueError:
                    self.status_message = "The selected color is invalid."
            return

        for rect, size in self.size_buttons.values():
            if rect.collidepoint(position):
                self.brush_size = size
                return

        for label, rect in self.shape_mode_buttons.items():
            if rect.collidepoint(position):
                self.filled_shapes = label == "Filled"
                self.status_message = f"{label} shapes selected."
                return

        if self.slider_rect.inflate(12, 18).collidepoint(position):
            self.slider_dragging = True
            self._set_brush_size_from_x(position[0])
            return

        if self.canvas_rect.collidepoint(position):
            self._begin_action(self._local_canvas_point(position))

    def _begin_action(self, point):
        tool = self.active_tool
        color = WHITE if tool == "eraser" else self.current_color
        self.current_action = {
            "before": self.canvas.copy(),
            "color": color,
            "end": point,
            "filled": self.filled_shapes,
            "points": [point] if tool in {"brush", "eraser"} else [],
            "size": self.brush_size,
            "start": point,
            "tool": tool,
        }

        if tool in {"brush", "eraser"}:
            radius = max(1, self.brush_size // 2)
            pygame.draw.circle(self.canvas, color, point, radius)

    def _update_action(self, point):
        action = self.current_action
        if action["tool"] in {"brush", "eraser"}:
            previous = action["points"][-1]
            pygame.draw.line(
                self.canvas, action["color"], previous, point, action["size"]
            )
            pygame.draw.circle(
                self.canvas,
                action["color"],
                previous,
                max(1, action["size"] // 2),
            )
            action["points"].append(point)
        else:
            action["end"] = point

    def _apply_action(self, surface, action):
        tool = action["tool"]
        color = action["color"]
        size = action["size"]

        if tool in {"brush", "eraser"}:
            points = action["points"]
            if len(points) == 1:
                pygame.draw.circle(surface, color, points[0], max(1, size // 2))
                return
            for index in range(1, len(points)):
                pygame.draw.line(surface, color, points[index - 1], points[index], size)
                pygame.draw.circle(
                    surface, color, points[index], max(1, size // 2)
                )
            return

        start_x, start_y = action["start"]
        end_x, end_y = action["end"]
        if tool == "line":
            pygame.draw.line(surface, color, (start_x, start_y), (end_x, end_y), size)
        elif tool == "rectangle":
            rect = pygame.Rect(start_x, start_y, end_x - start_x, end_y - start_y)
            rect.normalize()
            pygame.draw.rect(
                surface,
                color,
                rect,
                0 if action["filled"] else size,
            )
        elif tool == "circle":
            radius = round(math.hypot(end_x - start_x, end_y - start_y))
            pygame.draw.circle(
                surface,
                color,
                (start_x, start_y),
                radius,
                0 if action["filled"] else size,
            )

    def _finish_action(self):
        action = self.current_action
        self.current_action = None
        if not action:
            return

        if action["tool"] in SHAPE_TOOLS:
            if action["start"] == action["end"]:
                return
            self._apply_action(self.canvas, action)

        self.undo_stack.append(action["before"])
        if len(self.undo_stack) > MAX_HISTORY:
            self.undo_stack.pop(0)
        self.redo_stack.clear()
        self.status_message = f"{TOOL_LABELS[action['tool']]} action completed."

    def undo(self):
        if not self.undo_stack:
            self.status_message = "Nothing to undo."
            return
        self.redo_stack.append(self.canvas.copy())
        self.canvas = self.undo_stack.pop()
        self.status_message = "Last action undone."

    def redo(self):
        if not self.redo_stack:
            self.status_message = "Nothing to redo."
            return
        self.undo_stack.append(self.canvas.copy())
        if len(self.undo_stack) > MAX_HISTORY:
            self.undo_stack.pop(0)
        self.canvas = self.redo_stack.pop()
        self.status_message = "Action restored."

    def clear_canvas(self):
        try:
            confirmed = self.confirm_clear()
        except OSError as error:
            self.status_message = f"Could not confirm clearing the canvas: {error}"
            return
        if not confirmed:
            self.status_message = "Clear cancelled."
            return
        self.undo_stack.append(self.canvas.copy())
        if len(self.undo_stack) > MAX_HISTORY:
            self.undo_stack.pop(0)
        self.redo_stack.clear()
        self.canvas.fill(WHITE)
        self.status_message = "Canvas cleared. Use Undo to restore it."

    def _record_replacement_canvas(self, replacement):
        self.undo_stack.append(self.canvas.copy())
        if len(self.undo_stack) > MAX_HISTORY:
            self.undo_stack.pop(0)
        self.redo_stack.clear()
        self.canvas = replacement

    @staticmethod
    def _create_dialog_root():
        import tkinter as tk

        root = None
        try:
            root = tk.Tk()
            root.withdraw()
            root.attributes("-topmost", True)
        except tk.TclError as error:
            if root is not None:
                try:
                    root.destroy()
                except tk.TclError:
                    pass
            raise OSError(f"Could not open a desktop dialog: {error}") from error
        return root, tk

    def _choose_open_path(self):
        from tkinter import filedialog

        root, tk = self._create_dialog_root()
        try:
            return filedialog.askopenfilename(
                parent=root,
                title="Open drawing",
                filetypes=(
                    ("Image files", "*.png *.jpg *.jpeg"),
                    ("PNG images", "*.png"),
                    ("JPEG images", "*.jpg *.jpeg"),
                ),
            )
        except tk.TclError as error:
            raise OSError(f"Could not open the file dialog: {error}") from error
        finally:
            try:
                root.destroy()
            except tk.TclError:
                pass

    def _choose_save_path(self):
        from tkinter import filedialog

        root, tk = self._create_dialog_root()
        try:
            return filedialog.asksaveasfilename(
                parent=root,
                title="Save drawing as PNG",
                defaultextension=".png",
                filetypes=(("PNG image", "*.png"),),
            )
        except tk.TclError as error:
            raise OSError(f"Could not open the file dialog: {error}") from error
        finally:
            try:
                root.destroy()
            except tk.TclError:
                pass

    def _choose_custom_color(self, current_color):
        from tkinter import colorchooser

        root, tk = self._create_dialog_root()
        try:
            selected = colorchooser.askcolor(
                color=current_color,
                title="Choose drawing color",
                parent=root,
            )[1]
            return selected
        except tk.TclError as error:
            raise OSError(f"Could not open the color dialog: {error}") from error
        finally:
            try:
                root.destroy()
            except tk.TclError:
                pass

    def _confirm_clear(self):
        from tkinter import messagebox

        root, tk = self._create_dialog_root()
        try:
            return messagebox.askyesno(
                "Clear canvas",
                "Clear the entire drawing canvas? You can undo this action.",
                parent=root,
            )
        except tk.TclError as error:
            self.status_message = f"Could not confirm clearing the canvas: {error}"
            return False
        finally:
            try:
                root.destroy()
            except tk.TclError:
                pass

    def save_drawing(self, path=None):
        try:
            destination = path or self.save_file_dialog()
            if not destination:
                self.status_message = "Save cancelled."
                return False
            destination = Path(destination)
            if destination.suffix.lower() != ".png":
                destination = destination.with_suffix(".png")
            pygame.image.save(self.canvas, str(destination))
        except (OSError, pygame.error, ValueError) as error:
            self.status_message = f"Save failed: {error}"
            return False

        self.status_message = f"Saved {destination.name}."
        return True

    def open_drawing(self, path=None):
        try:
            source = path or self.open_file_dialog()
            if not source:
                self.status_message = "Open cancelled."
                return False
            source = Path(source)
            if source.suffix.lower() not in SUPPORTED_IMAGE_TYPES:
                self.status_message = "Open a PNG, JPG, or JPEG image."
                return False

            image = pygame.image.load(str(source)).convert_alpha()
            scaled_image = scale_image_to_fit(image, self.canvas.get_size())
            replacement = pygame.Surface(self.canvas.get_size())
            replacement.fill(WHITE)
            position = (
                (replacement.get_width() - scaled_image.get_width()) // 2,
                (replacement.get_height() - scaled_image.get_height()) // 2,
            )
            replacement.blit(scaled_image, position)
        except (OSError, pygame.error, ValueError) as error:
            self.status_message = f"Open failed: {error}"
            return False

        self._record_replacement_canvas(replacement)
        self.status_message = f"Opened {source.name}."
        return True

    def _handle_key(self, event):
        control_pressed = bool(event.mod & pygame.KMOD_CTRL)
        if control_pressed:
            if event.key == pygame.K_z:
                self.undo()
            elif event.key == pygame.K_y:
                self.redo()
            elif event.key == pygame.K_s:
                self.save_drawing()
            elif event.key == pygame.K_o:
                self.open_drawing()
            return

        if event.key == pygame.K_DELETE:
            self.clear_canvas()
        elif event.key == pygame.K_e:
            self.active_tool = "eraser"
            self.status_message = "Eraser selected."
        elif event.key == pygame.K_b:
            self.active_tool = "brush"
            self.status_message = "Brush selected."

    def handle_event(self, event):
        if event.type == pygame.QUIT:
            self.running = False
            return

        if event.type == pygame.VIDEORESIZE:
            size = (
                max(MINIMUM_WINDOW_SIZE[0], event.w),
                max(MINIMUM_WINDOW_SIZE[1], event.h),
            )
            self.screen = pygame.display.set_mode(size, pygame.RESIZABLE)
            self._update_layout(size)
            return

        if event.type == pygame.KEYDOWN:
            self._handle_key(event)
            return

        if event.type == pygame.MOUSEBUTTONDOWN and event.button == 1:
            self._handle_left_click(event.pos)
            return

        if event.type == pygame.MOUSEMOTION:
            left_down = bool(event.buttons and event.buttons[0])
            if self.slider_dragging and left_down:
                self._set_brush_size_from_x(event.pos[0])
            elif self.current_action and left_down:
                self._update_action(self._local_canvas_point(event.pos))
            return

        if event.type == pygame.MOUSEBUTTONUP and event.button == 1:
            self.slider_dragging = False
            self._finish_action()

    def run(self):
        try:
            while self.running:
                for event in pygame.event.get():
                    self.handle_event(event)
                self.draw()
                self.clock.tick(60)
        finally:
            pygame.quit()
