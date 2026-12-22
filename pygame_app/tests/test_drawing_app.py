import os
import tempfile
import unittest
from pathlib import Path

os.environ.setdefault("SDL_VIDEODRIVER", "dummy")
os.environ.setdefault("SDL_AUDIODRIVER", "dummy")

import pygame

from drawing_app import PALETTE, DrawingApp, WHITE, scale_image_to_fit


class DrawingAppTests(unittest.TestCase):
    def setUp(self):
        pygame.init()
        self.confirm_clear_result = True
        self.open_path = None
        self.save_path = None
        self.custom_color_value = None
        self.app = DrawingApp(
            window_size=(1100, 740),
            open_file_dialog=lambda: self.open_path,
            save_file_dialog=lambda: self.save_path,
            custom_color_dialog=lambda current: self.custom_color_value,
            confirm_clear=lambda: self.confirm_clear_result,
        )

    def tearDown(self):
        pygame.quit()

    def draw_drag(self, tool, start, end):
        self.app.active_tool = tool
        start_pos = (
            self.app.canvas_rect.left + start[0],
            self.app.canvas_rect.top + start[1],
        )
        end_pos = (
            self.app.canvas_rect.left + end[0],
            self.app.canvas_rect.top + end[1],
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": start_pos}
            )
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEMOTION,
                {"buttons": (1, 0, 0), "pos": end_pos, "rel": (0, 0)},
            )
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONUP, {"button": 1, "pos": end_pos}
            )
        )

    def test_freehand_color_and_palette_click_stays_outside_canvas(self):
        red_rect = self.app.palette_buttons["Red"]
        red_point = red_rect.center
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": red_point}
            )
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONUP, {"button": 1, "pos": red_point}
            )
        )
        self.assertEqual(self.app.current_color, (229, 57, 53))
        self.assertEqual(len(self.app.undo_stack), 0)

        eraser_button = self.app.tool_buttons["eraser"].center
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": eraser_button}
            )
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONUP, {"button": 1, "pos": eraser_button}
            )
        )
        self.assertEqual(self.app.active_tool, "eraser")
        self.assertEqual(len(self.app.undo_stack), 0)

        self.draw_drag("brush", (40, 50), (100, 50))
        self.assertEqual(self.app.canvas.get_at((70, 50))[:3], (229, 57, 53))

        for name, color in PALETTE:
            palette_point = self.app.palette_buttons[name].center
            self.app.handle_event(
                pygame.event.Event(
                    pygame.MOUSEBUTTONDOWN,
                    {"button": 1, "pos": palette_point},
                )
            )
            self.assertEqual(self.app.current_color, color)
            self.assertIsNone(self.app.current_action)
            self.assertEqual(len(self.app.undo_stack), 1)

        self.custom_color_value = "#12ab34"
        custom_button = self.app.custom_color_button.center
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": custom_button}
            )
        )
        self.assertEqual(self.app.current_color, (18, 171, 52))
        self.assertEqual(len(self.app.undo_stack), 1)

    def test_brush_size_eraser_and_shape_styles(self):
        large_button = self.app.size_buttons["Large"][0].center
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": large_button}
            )
        )
        self.assertEqual(self.app.brush_size, 16)

        slider_end = (self.app.slider_rect.right, self.app.slider_rect.centery)
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONDOWN, {"button": 1, "pos": slider_end}
            )
        )
        self.app.handle_event(
            pygame.event.Event(
                pygame.MOUSEBUTTONUP, {"button": 1, "pos": slider_end}
            )
        )
        self.assertEqual(self.app.brush_size, 32)

        self.app.brush_size = 12
        self.draw_drag("brush", (40, 60), (140, 60))
        self.draw_drag("eraser", (90, 30), (90, 90))
        self.assertEqual(self.app.canvas.get_at((90, 60))[:3], WHITE)

        self.app.current_color = (0, 0, 255)
        self.app.filled_shapes = True
        self.draw_drag("rectangle", (180, 80), (240, 130))
        self.assertEqual(self.app.canvas.get_at((200, 100))[:3], (0, 0, 255))

        self.app.current_color = (0, 128, 0)
        self.draw_drag("circle", (320, 100), (350, 100))
        self.assertEqual(self.app.canvas.get_at((320, 100))[:3], (0, 128, 0))

    def test_line_and_outline_shapes_use_current_color(self):
        self.app.current_color = (255, 0, 0)
        self.draw_drag("line", (30, 140), (130, 140))
        self.assertEqual(self.app.canvas.get_at((80, 140))[:3], (255, 0, 0))

        self.app.filled_shapes = False
        self.draw_drag("rectangle", (180, 150), (240, 200))
        self.assertEqual(self.app.canvas.get_at((180, 175))[:3], (255, 0, 0))
        self.assertEqual(self.app.canvas.get_at((210, 175))[:3], WHITE)

        self.draw_drag("circle", (300, 150), (350, 150))
        self.assertEqual(self.app.canvas.get_at((349, 150))[:3], (255, 0, 0))
        self.assertEqual(self.app.canvas.get_at((300, 150))[:3], WHITE)

    def test_undo_redo_clear_and_new_action_history(self):
        self.draw_drag("brush", (50, 50), (100, 50))
        self.app.undo()
        self.assertEqual(self.app.canvas.get_at((75, 50))[:3], WHITE)
        self.app.redo()
        self.assertNotEqual(self.app.canvas.get_at((75, 50))[:3], WHITE)

        self.confirm_clear_result = False
        self.app.clear_canvas()
        self.assertNotEqual(self.app.canvas.get_at((75, 50))[:3], WHITE)

        self.confirm_clear_result = True
        self.app.clear_canvas()
        self.assertEqual(self.app.canvas.get_at((75, 50))[:3], WHITE)
        self.app.undo()
        self.assertNotEqual(self.app.canvas.get_at((75, 50))[:3], WHITE)

        self.app.undo()
        self.draw_drag("line", (150, 100), (200, 100))
        self.assertEqual(self.app.redo_stack, [])

    def test_save_open_and_aspect_ratio(self):
        with tempfile.TemporaryDirectory() as folder:
            output_path = Path(folder) / "drawing"
            self.save_path = str(output_path)
            self.draw_drag("brush", (20, 20), (80, 20))
            self.assertTrue(self.app.save_drawing())
            saved_path = output_path.with_suffix(".png")
            self.assertTrue(saved_path.exists())
            saved_image = pygame.image.load(str(saved_path))
            self.assertEqual(saved_image.get_size(), self.app.canvas.get_size())

            source = pygame.Surface((40, 20))
            source.fill((12, 34, 56))
            png_path = Path(folder) / "source.png"
            pygame.image.save(source, str(png_path))
            self.assertTrue(self.app.open_drawing(str(png_path)))
            self.assertEqual(
                self.app.canvas.get_at(
                    (self.app.canvas.get_width() // 2, self.app.canvas.get_height() // 2)
                )[:3],
                (12, 34, 56),
            )

            jpg_path = Path(folder) / "source.jpg"
            pygame.image.save(source, str(jpg_path))
            self.assertTrue(self.app.open_drawing(str(jpg_path)))
            self.assertFalse(self.app.open_drawing(str(Path(folder) / "bad.gif")))
            self.assertIn("PNG, JPG", self.app.status_message)
            self.assertFalse(
                self.app.open_drawing(str(Path(folder) / "missing.png"))
            )
            self.assertIn("Open failed", self.app.status_message)
            self.assertFalse(
                self.app.save_drawing(str(Path(folder) / "missing" / "drawing.png"))
            )
            self.assertIn("Save failed", self.app.status_message)

            fitted = scale_image_to_fit(source, (200, 100))
            self.assertEqual(fitted.get_size(), (200, 100))
            narrow_fit = scale_image_to_fit(source, (100, 100))
            self.assertAlmostEqual(
                narrow_fit.get_width() / narrow_fit.get_height(), 2.0, places=1
            )

    def test_file_shortcuts_and_delete_confirmation(self):
        with tempfile.TemporaryDirectory() as folder:
            output_path = Path(folder) / "shortcut.png"
            self.save_path = str(output_path)
            self.app.handle_event(
                pygame.event.Event(
                    pygame.KEYDOWN, {"key": pygame.K_s, "mod": pygame.KMOD_CTRL}
                )
            )
            self.assertTrue(output_path.exists())

            source = pygame.Surface((30, 20))
            source.fill((40, 80, 120))
            source_path = Path(folder) / "opened.png"
            pygame.image.save(source, str(source_path))
            self.open_path = str(source_path)
            self.app.handle_event(
                pygame.event.Event(
                    pygame.KEYDOWN, {"key": pygame.K_o, "mod": pygame.KMOD_CTRL}
                )
            )
            sample_point = (
                self.app.canvas.get_width() // 2,
                self.app.canvas.get_height() // 2,
            )
            self.assertEqual(
                self.app.canvas.get_at(sample_point)[:3], (40, 80, 120)
            )

            self.confirm_clear_result = False
            self.app.handle_event(
                pygame.event.Event(
                    pygame.KEYDOWN, {"key": pygame.K_DELETE, "mod": 0}
                )
            )
            self.assertEqual(
                self.app.canvas.get_at(sample_point)[:3], (40, 80, 120)
            )
            self.confirm_clear_result = True
            self.app.handle_event(
                pygame.event.Event(
                    pygame.KEYDOWN, {"key": pygame.K_DELETE, "mod": 0}
                )
            )
            self.assertEqual(self.app.canvas.get_at(sample_point)[:3], WHITE)
            self.app.undo()
            self.assertEqual(
                self.app.canvas.get_at(sample_point)[:3], (40, 80, 120)
            )

    def test_keyboard_shortcuts_and_window_close(self):
        self.draw_drag("brush", (20, 20), (90, 20))
        self.app.handle_event(
            pygame.event.Event(
                pygame.KEYDOWN, {"key": pygame.K_z, "mod": pygame.KMOD_CTRL}
            )
        )
        self.assertEqual(self.app.canvas.get_at((50, 20))[:3], WHITE)
        self.app.handle_event(
            pygame.event.Event(
                pygame.KEYDOWN, {"key": pygame.K_y, "mod": pygame.KMOD_CTRL}
            )
        )
        self.assertNotEqual(self.app.canvas.get_at((50, 20))[:3], WHITE)

        self.app.handle_event(
            pygame.event.Event(pygame.KEYDOWN, {"key": pygame.K_e, "mod": 0})
        )
        self.assertEqual(self.app.active_tool, "eraser")
        self.app.handle_event(
            pygame.event.Event(pygame.KEYDOWN, {"key": pygame.K_b, "mod": 0})
        )
        self.assertEqual(self.app.active_tool, "brush")

        self.app.handle_event(pygame.event.Event(pygame.QUIT, {}))
        self.assertFalse(self.app.running)

    def test_run_loop_closes_cleanly(self):
        pygame.event.clear()
        pygame.event.post(pygame.event.Event(pygame.QUIT, {}))
        self.app.run()
        self.assertFalse(self.app.running)
        self.assertFalse(pygame.display.get_init())


if __name__ == "__main__":
    unittest.main()
