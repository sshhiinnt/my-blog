
import Link from "next/link";
import Image from "next/image";

type YoutubeVideo = {
    videoId: string;
    title: string;
    published: string;
}

async function getYoutubeVideos(): Promise<YoutubeVideo[]> {

    const channelId = process.env.YOUTUBE_CHANNEL_ID;

    if (!channelId) {
        return [];
    }

    try {
        const response = await fetch(
            `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
            {
                next: { revalidate: 3600 }
            }
        );

        if (!response.ok) {
            throw new Error("YouTube RSSの取得に失敗");
        }

        const xml = await response.text();
        const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];

        return videos.slice(0, 4).map((video) => {
            const entry = video[1];

            const videoId = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? "";
            const title = entry.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
            const published = entry.match(/<published>(.*?)<\/published>/)?.[1] ?? "";

            return {
                videoId,
                title,
                published
            };

        }).filter((video) => video.videoId);

    } catch (error) {
        console.error("YT動画取得エラー", error);
        return []
    }
}

export default async function YoutubeVideos() {
    const videos = await getYoutubeVideos();

    return (
        <section className="bg-surface">
            <h2 className="text-text text-center font-semibold text-xl py-16">新着動画</h2>
            <div className="grid grid-cols-2 gap-4 max-w-5xl mx-auto">
                {videos.map((video) => (
                    <Link
                        key={video.videoId}
                        href={`https://www.youtube.com/watch?v=${video.videoId}`}
                        rel="noopener noreferrer"
                        className="group"
                    >
                        <div className="relative aspect-video overflow-hidden rounded-md">
                            <Image
                                src={`https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`}
                                alt={video.title}
                                fill
                                sizes="(max-width: 768px) 50vw, 400px"
                                className="object-cover transition-transform group-hover:scale-95"
                            />
                        </div>

                        <h3 className="text-text font-bold mt-2 line-clamp-2">
                            {video.title}
                        </h3>

                        <p className="text-text text-sm mt-1">
                            {new Date(video.published).toLocaleDateString("ja-JP")}
                        </p>

                    </Link>
                ))}
            </div>
        </section>
    );
}