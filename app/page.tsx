'use client'
import Navbar from "@/components/Navbar"
import SearchBar from "@/components/SearchBar"
import ArticleCard, { Article } from "@/components/ArticleCard"
import { useArticle } from "@/hooks/useArticle"

import { useRouter } from "next/navigation"

export default function Blog() {
  const { articles, filtered, loading, handleSearch } = useArticle()
  const router = useRouter()

  const dataToRender = filtered.length > 0 ? filtered : articles

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <p className="text-center mt-10 text-gray-600">Loading articles ...</p>
      ) : dataToRender.length === 0 ? (
        <p className="text-center mt-10 text-gray-600">No articles found</p>
      ) : (
        <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {dataToRender.map((article: Article) => (
            <ArticleCard
              key={article.objectId || article.title} // fallback key jika tidak ada objectId
              article={article}
              onDetail={() => router.push(`/articles/${article.objectId}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
