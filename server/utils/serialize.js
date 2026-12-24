function toIdString(value) {
    return value ? String(value) : null;
}

function decimalToNumber(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === "object" && value.$numberDecimal) {
        const parsed = Number(value.$numberDecimal);
        return Number.isFinite(parsed) ? parsed : null;
    }
    if (typeof value.toString === "function") {
        const parsed = Number(value.toString());
        return Number.isFinite(parsed) ? parsed : null;
    }
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
}

module.exports = { toIdString, decimalToNumber };