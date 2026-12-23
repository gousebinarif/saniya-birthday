"""Generate a QR PNG for the published birthday website URL.
Usage: py make_qr.py https://username.github.io/saniya-birthday/
"""
import sys

try:
    import qrcode
except ImportError:
    raise SystemExit('Install dependency first: py -m pip install "qrcode[pil]"')

if len(sys.argv) != 2 or not sys.argv[1].startswith(("https://", "http://")):
    raise SystemExit("Usage: py make_qr.py https://your-published-site/")

qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=4,
)
qr.add_data(sys.argv[1])
qr.make(fit=True)
image = qr.make_image(fill_color="#24152f", back_color="white")
image.save("saniya-birthday-qr.png")
print("Saved saniya-birthday-qr.png")
