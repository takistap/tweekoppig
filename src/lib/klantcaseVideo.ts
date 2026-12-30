export function resolveKlantcasePoster(fields: any, featuredImage: any): string {
    return (
        fields?.videostill?.node?.sourceUrl ||
        fields?.groteFoto?.node?.sourceUrl ||
        featuredImage?.node?.sourceUrl ||
        ""
    );
}

export function getKlantcaseVideoConfig(item: any) {
    const fields = item?.klantcaseFields || {};
    const bunnyId = String(fields?.bunnyId || "").trim();
    const fallbackEmbed = String(fields?.groteVideo || fields?.groteIvory || "").trim();
    const posterUrl = resolveKlantcasePoster(fields, item?.featuredImage);

    return {
        hasBunny: Boolean(bunnyId),
        bunnyId,
        fallbackEmbed,
        posterUrl,
        hasVideo: Boolean(bunnyId || fallbackEmbed),
    };
}
