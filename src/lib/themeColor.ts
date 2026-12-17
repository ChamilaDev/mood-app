/** Colours the browser bar to match the screen. Call without a colour to go back to white. */
export const setThemeColor = (color = '#ffffff') => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
