(() => {
    const storageKey = "rockies.global-palette.v1";
    const isHexColor = color => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color);

    window.RockiePaletteStore = Object.freeze({
        load(defaultColors = []) {
            const stored = window.localStorage.getItem(storageKey);
            const colors = stored === null ? defaultColors : JSON.parse(stored);
            if (!Array.isArray(colors) || colors.some(color => !isHexColor(color))) {
                throw new TypeError("Saved rockie palette data is invalid.");
            }
            return colors;
        },
        save(colors) {
            if (!Array.isArray(colors) || colors.some(color => !isHexColor(color))) {
                throw new TypeError("Cannot save invalid rockie palette data.");
            }
            window.localStorage.setItem(storageKey, JSON.stringify(colors));
        }
    });
})();
