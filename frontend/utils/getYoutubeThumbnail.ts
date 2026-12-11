export const getYoutubeThumbnail = (
    url: string
) => {
    try {
        const parsedUrl = new URL(url);

        let videoId = "";

        // Shorts URL
        if (
            parsedUrl.pathname.includes(
                "/shorts/"
            )
        ) {
            videoId =
                parsedUrl.pathname.split(
                    "/shorts/"
                )[1];
        }

        // Normal YouTube URL
        else {
            videoId =
                parsedUrl.searchParams.get(
                    "v"
                ) || "";
        }

        if (!videoId) {
            return "/images/placeholder.jpg";
        }

        return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    } catch {
        return "/images/placeholder.jpg";
    }
};