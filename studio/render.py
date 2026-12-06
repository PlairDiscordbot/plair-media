"""Render an animated HTML page (defines window.seek(t)) to an mp4.
usage: python render.py page.html out.mp4 seconds [still_times...]
With still times, only saves PNG frames (stills/<t>.jpg) for checking."""
import sys, subprocess, os, pathlib
from playwright.sync_api import sync_playwright

page_path = pathlib.Path(sys.argv[1]).resolve()
out = sys.argv[2]
dur = float(sys.argv[3])
stills = [float(x) for x in sys.argv[4:]]
FPS = 30

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--force-color-profile=srgb"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    pg.goto(page_path.as_uri())
    pg.wait_for_function("document.fonts.ready.then(() => true)")
    pg.wait_for_timeout(300)
    if stills:
        os.makedirs("stills", exist_ok=True)
        for t in stills:
            pg.evaluate(f"window.seek({t})")
            pg.screenshot(path=f"stills/{page_path.stem}_{t}.jpg", type="jpeg", quality=85)
        sys.exit(0)
    tmp = out[:-4] + ".tmp.mp4"
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
    n = int(round(dur * FPS))
    for i in range(n):
        pg.evaluate(f"window.seek({i / FPS})")
        ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
    ff.stdin.close()
    if ff.wait() == 0:
        os.replace(tmp, out)
    else:
        sys.exit("ffmpeg failed")
    b.close()
