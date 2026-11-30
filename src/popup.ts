async function showTabInfo(): Promise<void> {
  const titleEl = document.getElementById("title") as HTMLHeadingElement;
  const urlEl = document.getElementById("url") as HTMLParagraphElement;

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    titleEl.textContent = tab.title ?? "No title";
    urlEl.textContent = tab.url ?? "No URL";
  } catch (err) {
    titleEl.textContent = "Error loading tab info";
    urlEl.textContent = err instanceof Error ? err.message : "Unknown error";
  }
}

showTabInfo();
