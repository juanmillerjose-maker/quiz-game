import asyncio
from playwright.async_api import async_playwright
import os

async def capture_previews():
    file_path = os.path.abspath("C:/Users/USER/Downloads/quiz game/index.html")
    url = f"file://{file_path}"

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)

        # Desktop screenshots
        page = await browser.new_page(viewport={"width": 1200, "height": 800})
        await page.goto(url, wait_until="networkidle")
        await page.wait_for_timeout(1000)

        await page.screenshot(path="preview_start.png", full_page=True)
        print("📸 Start screen captured")

        # Start quiz with easy settings
        await page.select_option('#categorySelect', 'mixed')
        await page.select_option('#difficultySelect', 'easy')
        await page.select_option('#questionCount', '5')
        await page.click('#startBtn')
        await page.wait_for_timeout(3000)

        await page.screenshot(path="preview_question.png", full_page=True)
        print("📸 Question screen captured")

        # Answer a question
        btns = await page.query_selector_all('.answer-btn')
        if btns:
            await btns[0].click()
            await page.wait_for_timeout(1000)
            await page.screenshot(path="preview_feedback.png", full_page=True)
            print("📸 Feedback screen captured")

            await page.click('#nextBtn')
            await page.wait_for_timeout(1000)

        # Quick complete
        for _ in range(4):
            btns = await page.query_selector_all('.answer-btn')
            if btns:
                await btns[0].click()
                await page.wait_for_timeout(300)
                await page.click('#nextBtn')
                await page.wait_for_timeout(300)

        await page.wait_for_timeout(1000)
        await page.screenshot(path="preview_results.png", full_page=True)
        print("📸 Results screen captured")

        # Mobile
        await page.set_viewport_size({"width": 375, "height": 667})
        await page.wait_for_timeout(500)
        await page.screenshot(path="preview_mobile.png", full_page=True)
        print("📸 Mobile view captured")

        await browser.close()
        print("\n✅ All preview images saved!")

if __name__ == "__main__":
    asyncio.run(capture_previews())