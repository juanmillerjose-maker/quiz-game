import asyncio
from playwright.async_api import async_playwright
import os

async def preview_game():
    file_path = os.path.abspath("C:/Users/USER/Downloads/quiz game/index.html")
    url = f"file://{file_path}"

    async with async_playwright() as p:
        # Launch in headed mode so user can see it
        browser = await p.chromium.launch(headless=False)
        page = await browser.new_page(viewport={"width": 1200, "height": 800})

        print(f"Opening Quiz Master at: {url}")
        await page.goto(url, wait_until="networkidle")

        # Keep browser open for user to interact
        print("\n✅ Quiz Master is now open in Chromium!")
        print("   You can play the game in the browser window.")
        print("   Press Ctrl+C here to close when done.\n")

        # Wait indefinitely
        try:
            await page.wait_for_event('close', timeout=0)
        except KeyboardInterrupt:
            pass

        await browser.close()

if __name__ == "__main__":
    asyncio.run(preview_game())