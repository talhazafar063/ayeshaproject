if __package__:
    from .drawing_app import DrawingApp
else:
    from drawing_app import DrawingApp


def main():
    DrawingApp().run()


if __name__ == "__main__":
    main()
