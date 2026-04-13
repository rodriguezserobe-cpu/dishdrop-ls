export function formatCurrency(priceCents) {
    const dollar = (priceCents / 100).toFixed(2);
    return (dollar * 16).toFixed(2);
}