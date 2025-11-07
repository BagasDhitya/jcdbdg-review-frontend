'use client'

export interface Article {
    objectId: string
    title: string
    image?: string
    content: string
    author: string
    created: string
}

interface ArticleCardProps {
    article: Article
    onDetail: (id: string) => void
}

export default function ArticleCard({ article, onDetail }: ArticleCardProps) {
    return (
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {article.image && (
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                />
            )}

            <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{article.title}</h2>
                <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                    {article.content}
                </p>

                <div className="mt-3 text-gray-500 text-xs flex justify-between">
                    <span>By {article.author}</span>
                    <span>{new Date(article.created).toLocaleDateString()}</span>
                </div>

                <div className="mt-3">
                    <button
                        onClick={() => onDetail(article.objectId)}
                        className="p-2 rounded-md bg-gray-800 text-white font-semibold hover:bg-gray-700 transition"
                    >
                        See Detail
                    </button>
                </div>
            </div>
        </div>
    )
}
