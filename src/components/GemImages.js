const importAll = (r) => {
    const images = {};
    r.keys().forEach((key) => {
        const fileName = key.replace('./', '').replace(/\.[^/.]+$/, '');
        images[fileName] = r(key).default || r(key);
    });
    return images;
};

const images = importAll(require.context('../images/gems/skills', false, /\.(png|jpe?g|svg|webp)$/));
6
export const getImageForDisplayName = (displayName) => {
    if (!displayName) return null;
    const key = displayName.replace(/\s+/g, '_');
    return images[key] || null;
};

export default images;
