// src/components/GemImages.js
// A simple map of all images in /src/images/gems created via require.context (webpack)
const importAll = (r) => {
    const images = {};
    r.keys().forEach((key) => {
        // key format: './Ice_Trap.png' -> filename without extension
        const fileName = key.replace('./', '').replace(/\.[^/.]+$/, '');
        images[fileName] = r(key).default || r(key);
    });
    return images;
};

// require all files in src/images/gems
const images = importAll(require.context('../images/gems/skills', false, /\.(png|jpe?g|svg|webp)$/));

/**
 * getImageForDisplayName("Ice Trap") -> images["Ice_Trap"] or null
 */
export const getImageForDisplayName = (displayName) => {
    if (!displayName) return null;
    const key = displayName.replace(/\s+/g, '_');
    return images[key] || null;
};

export default images;
