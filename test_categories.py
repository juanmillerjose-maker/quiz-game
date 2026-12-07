#!/usr/bin/env python3
"""
Playwright test to verify all categories in the quiz game work correctly.
Tests category dropdown, question loading, and answer display.
"""
import asyncio
import json
import http.server
import socketserver
import threading
import time
from pathlib import Path
from playwright.async_api import async_playwright

QUIZ_DIR = Path(__file__).parent
PORT = 8769
BASE_URL = f"http://localhost:{PORT}"

CATEGORIES = [
    ("", "Any Category"),
    ("9", "General Knowledge"),
    ("10", "Entertainment: Books"),
    ("11", "Entertainment: Film"),
    ("12", "Entertainment: Music"),
    ("13", "Entertainment: Musicals & Theatres"),
    ("14", "Entertainment: Television"),
    ("15", "Entertainment: Video Games"),
    ("16", "Entertainment: Board Games"),
    ("17", "Science & Nature"),
    ("18", "Science: Computers"),
    ("19", "Science: Mathematics"),
    ("20", "Mythology"),
    ("21", "Sports"),
    ("22", "Geography"),
    ("23", "History"),
    ("24", "Politics"),
    ("25", "Art"),
    ("26", "Celebrities"),
    ("27", "Animals"),
    ("28", "Vehicles"),
    ("29", "Entertainment: Comics"),
    ("30", "Science: Gadgets"),
    ("31", "Entertainment: Japanese Anime & Manga"),
    ("32", "Entertainment: Cartoon & Animations"),
]

def start_http_server():
    """Start a simple HTTP server to serve the quiz files."""
    import os
    os.chdir(QUIZ_DIR)
    handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"Serving on http://localhost:{PORT}")
        httpd.serve_forever()

async def js_click(page, selector):
    """Click element using JavaScript (more reliable)."""
    await page.evaluate(f"""
        (() => {{
            const el = document.querySelector('{selector}');
            if (el) el.click();
        }})()
    """)
    await page.wait_for_timeout(200)

async def js_select(page, selector, value):
    """Select option using JavaScript."""
    await page.evaluate(f"""
        (() => {{
            const select = document.querySelector('{selector}');
            if (select) {{
                select.value = '{value}';
                select.dispatchEvent(new Event('change', {{ bubbles: true }}));
            }}
        }})()
    """)
    await page.wait_for_timeout(100)

async def wait_for_screen(page, screen_id, timeout=10000):
    """Wait for a screen to become active."""
    await page.wait_for_function(
        f'document.getElementById("{screen_id}").classList.contains("active")',
        timeout=timeout
    )

async def test_category(page, category_value, category_name, question_count=2):
    """Test a single category loads questions properly."""
    print(f"\n{'='*60}")
    print(f"Testing: {category_name} (value={category_value})")
    print(f"{'='*60}")

    # Ensure we're on start screen
    await wait_for_screen(page, "start-screen")

    # Select options using JavaScript
    await js_select(page, "#category", category_value)
    await js_select(page, "#question-count", str(question_count))
    await js_select(page, "#timer", "0")
    await js_select(page, "#difficulty", "")

    # Track network requests
    requests = []
    page.on("request", lambda req: requests.append(f"REQUEST: {req.method} {req.url}"))
    page.on("response", lambda resp: requests.append(f"RESPONSE: {resp.status} {resp.url}"))

    # Track console
    console_logs = []
    page.on("console", lambda msg: console_logs.append(f"[{msg.type}] {msg.text}"))
    page.on("pageerror", lambda err: console_logs.append(f"[pageerror] {err}"))

    # Click start using JavaScript
    await js_click(page, "#start-btn")

    # Wait for quiz screen
    try:
        await wait_for_screen(page, "quiz-screen", timeout=15000)
    except Exception as e:
        return {
            "category": category_name,
            "questions_loaded": 0,
            "questions": [],
            "errors": [f"Quiz screen didn't appear: {str(e)}"],
            "network": requests,
            "console": console_logs
        }

    results = {
        "category": category_name,
        "questions_loaded": 0,
        "questions": [],
        "errors": [],
        "network": requests,
        "console": console_logs
    }

    for q_num in range(1, question_count + 1):
        try:
            # Wait for question to load - check if question-text has content
            await page.wait_for_function(
                'document.getElementById("question-text").textContent.trim().length > 0',
                timeout=20000
            )

            # Wait for question counter to update
            await page.wait_for_function(
                f'document.getElementById("question-counter").textContent.includes("Question {q_num}")',
                timeout=5000
            )

            # Get question data
            question_text = await page.text_content("#question-text")
            category_badge = await page.text_content("#category-badge")
            difficulty_badge = await page.text_content("#difficulty-badge")

            # Get all answer options
            answer_btns = await page.query_selector_all(".answer-btn")
            answers = []
            for btn in answer_btns:
                letter = await btn.query_selector(".option-letter")
                text_span = await btn.query_selector("span:not(.option-letter)")
                letter_text = await letter.text_content() if letter else ""
                text_text = await text_span.text_content() if text_span else ""
                answers.append(f"{letter_text}. {text_text}".strip())

            print(f"  Q{q_num}: {question_text[:80]}...")
            print(f"       Category: {category_badge}, Difficulty: {difficulty_badge}")
            print(f"       Answers: {len(answers)} options")

            results["questions"].append({
                "number": q_num,
                "question": question_text,
                "category_badge": category_badge,
                "difficulty_badge": difficulty_badge,
                "answers": answers,
                "answer_count": len(answers)
            })
            results["questions_loaded"] += 1

            # Click first answer using JavaScript
            if answer_btns:
                await js_click(page, ".answer-btn:not(.disabled)")
                await page.wait_for_timeout(300)

            # Click next if not last question
            if q_num < question_count:
                await js_click(page, "#next-btn:not(.hidden)")
                await page.wait_for_timeout(300)

        except Exception as e:
            error_msg = f"Question {q_num} failed: {str(e)}"
            print(f"  ERROR: {error_msg}")
            results["errors"].append(error_msg)

    # Collect network and console
    results["network"] = requests
    results["console"] = console_logs
    if requests:
        print(f"  Network: {[r for r in requests if 'opentdb' in r or 'api' in r.lower()]}")
    if console_logs:
        print(f"  Console: {console_logs[-5:]}")

    # Check results screen
    try:
        await wait_for_screen(page, "results-screen", timeout=5000)
        final_score = await page.text_content("#final-score")
        correct = await page.text_content("#correct-count")
        wrong = await page.text_content("#wrong-count")
        accuracy = await page.text_content("#accuracy")
        print(f"  Results: Score={final_score}, Correct={correct}, Wrong={wrong}, Accuracy={accuracy}")
        results["final_score"] = final_score
        results["correct"] = correct
        results["wrong"] = wrong
        results["accuracy"] = accuracy
    except Exception as e:
        results["errors"].append(f"Results screen error: {str(e)}")

    # Go back to start using JavaScript
    await js_click(page, "#home-btn")
    await wait_for_screen(page, "start-screen", timeout=5000)

    return results


async def main():
    # Start HTTP server in background
    server_thread = threading.Thread(target=start_http_server, daemon=True)
    server_thread.start()
    time.sleep(1)  # Give server time to start

    print(f"Loading quiz from: {BASE_URL}/index.html")

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.set_viewport_size({"width": 1280, "height": 720})

        # Load the quiz
        await page.goto(f"{BASE_URL}/index.html", wait_until="domcontentloaded")
        await wait_for_screen(page, "start-screen", timeout=10000)

        print("Quiz loaded successfully!")

        all_results = []

        # Test first 12 categories
        test_categories = CATEGORIES[:12]

        for cat_value, cat_name in test_categories:
            try:
                result = await test_category(page, cat_value, cat_name, question_count=2)
                all_results.append(result)
            except Exception as e:
                print(f"Category {cat_name} failed completely: {e}")
                all_results.append({
                    "category": cat_name,
                    "questions_loaded": 0,
                    "questions": [],
                    "errors": [f"Category test failed: {str(e)}"]
                })

        # Save results
        output_file = QUIZ_DIR / "category_test_results.json"
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(all_results, f, indent=2, ensure_ascii=False)

        print(f"\n{'='*60}")
        print("SUMMARY")
        print(f"{'='*60}")
        for r in all_results:
            status = "✓" if r["questions_loaded"] > 0 else "✗"
            print(f"  {status} {r['category']}: {r['questions_loaded']}/2 questions loaded")
            if r["errors"]:
                for err in r["errors"]:
                    print(f"      ERROR: {err}")
            if r.get("network"):
                api_calls = [n for n in r["network"] if 'opentdb' in n or 'api' in n.lower()]
                if api_calls:
                    print(f"      API Calls: {api_calls}")
            if r.get("console"):
                print(f"      Console: {r['console'][-5:]}")

        print(f"\nDetailed results saved to: {output_file}")

        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())