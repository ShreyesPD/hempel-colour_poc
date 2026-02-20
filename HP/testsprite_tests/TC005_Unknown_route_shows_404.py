import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None

    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()

        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )

        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)

        # Open a new page in the browser context
        page = await context.new_page()

        # Interact with the page elements to simulate user flow
        # -> Navigate to http://localhost:3001
        await page.goto("http://localhost:3001", wait_until="commit", timeout=10000)
        
        # -> Navigate to /unknown-route-404-test (http://localhost:3001/unknown-route-404-test) and verify the page shows a 404 or 'not found' message/content.
        await page.goto("http://localhost:3001/unknown-route-404-test", wait_until="commit", timeout=10000)
        
        # --> Assertions to verify final state
        frame = context.pages[-1]
        # Assert the URL is the unknown route we navigated to
        assert "/unknown-route-404-test" in frame.url
        
        # Check the page body contains a 404 / not found indication
        try:
            body_text = await frame.locator('xpath=/html/body').inner_text()
        except Exception:
            # Fallback to full HTML if body element not present
            body_text = await frame.content()
        
        assert ("Route not found" in body_text) or ("not found" in body_text.lower()) or ("404" in body_text)
        await asyncio.sleep(5)

    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()

asyncio.run(run_test())
    