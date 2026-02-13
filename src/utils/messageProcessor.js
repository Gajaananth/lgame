/**
 * Formats a name: trims, limits to 20 chars, and applies Title Case.
 */
const formatName = (name, fallback) => {
    const clean = (name || '').trim().replace(/<[^>]*>?/gm, '');
    if (!clean) return fallback;

    return clean
        .substring(0, 20)
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};

/**
 * Personalizes a proposal sentence with smart grammar and safe replacement.
 */
export const personalizeSentence = (sentence, receiver, sender) => {
    if (!sentence) return '';

    const cleanReceiver = formatName(receiver, 'You');
    const cleanSender = formatName(sender, 'Someone');

    // Replace placeholders and clean up potential double spaces or punctuation glitches
    let result = sentence
        .replace(/{receiver}/g, cleanReceiver)
        .replace(/{sender}/g, cleanSender);

    // Post-processing for perfect English flow
    return result
        .replace(/\s+/g, ' ')               // No double spaces
        .replace(/\s([,.!?;:])/g, '$1')      // No spaces before punctuation
        .trim();
};
