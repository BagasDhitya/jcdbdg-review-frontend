'use client'
import { useState, useEffect } from "react";
import { Article } from "@/components/ArticleCard";
import { api } from "@/lib/api";

export function useArticle() {
    const [articles, setArticle] = useState<Article[]>([])
    const [filtered, setFiltered] = useState<Article[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    async function getArticle() {
        try {
            const response = await api.get('/data/articles')
            setArticle(response.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    function handleSearch(query: string) {
        if (!query) {
            setFiltered(articles)
        } else {
            const q = query.toLowerCase()
            setFiltered(articles.filter((a) =>
                a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)
            ))
        }
    }

    useEffect(() => {
        getArticle()
    }, [])

    return { articles, filtered, loading, handleSearch }
}