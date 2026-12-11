export type Tag = {
    name: string;
};

export type PodcastCardType = {
    id: number;
    title: string;
    description: string;
    podcastDate: string;
    url: string;
    tags: Tag[];
};

export type LatestPodcastType = {
    title: string;
    description: string;
    url: string;
};

export type BannerPodcastType = {
    image: {
        url: string;
    };
    url: string;
};

export type YoutubeHighlightType = {
    url: string;
};

export type PodcastPageType = {
    BannerPodcast: BannerPodcastType[];
    LatestPodcast: LatestPodcastType;
    podcastCards: PodcastCardType[];
    youtubeHighlights: YoutubeHighlightType[];
};

