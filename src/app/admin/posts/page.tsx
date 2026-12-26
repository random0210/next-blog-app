"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { cn } from "cn";
import { Category } from "@/app/_types/Category";

type PostApiResponse = {
  id: string;
  title: string;
  content: string;
  coverImageURL: string;
  createdAt: string;
  categories?: {
    category: Category;
  }[];
};

const Page: React.FC = () => {
  const [posts, setPosts] = useState<PostApiResponse[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchErrorMsg, setFetchErrorMsg] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch("/api/posts", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`${res.status}: ${res.statusText}`);
      }
      const data = (await res.json()) as PostApiResponse[];
      setPosts(data);
      setFetchErrorMsg(null);
    } catch (error) {
      setPosts(null);
      setFetchErrorMsg(
        error instanceof Error ? error.message : "記事の取得に失敗しました",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      await fetchPosts();
    };
    void load();
  }, [fetchPosts]);

  const handleDelete = async (post: PostApiResponse) => {
    if (!window.confirm(`記事「${post.title}」を本当に削除しますか？`)) {
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, {
        method: "DELETE",
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`${res.status}: ${res.statusText}`);
      }
      await fetchPosts();
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? `記事の削除に失敗しました\n${error.message}`
          : `予期せぬエラーが発生しました\n${error}`;
      console.error(errorMsg);
      window.alert(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="text-gray-500">
        <FontAwesomeIcon icon={faSpinner} className="mr-1 animate-spin" />
        Loading...
      </div>
    );
  }

  if (!posts) {
    return <div className="text-red-500">{fetchErrorMsg}</div>;
  }

  return (
    <main>
      <div className="mb-4 text-2xl font-bold">投稿記事の管理</div>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/posts/new"
          className="rounded-md bg-blue-500 px-4 py-1.5 font-bold text-white hover:bg-blue-600"
        >
          新規作成
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="text-gray-500">投稿記事は1件もありません。</div>
      ) : (
        <div className={cn("space-y-4", isSubmitting && "opacity-50")}>
          {posts.map((post) => (
            <div
              key={post.id}
              className="rounded-md border border-slate-300 p-4"
            >
              <div className="mb-1 flex items-start justify-between">
                <div className="text-sm text-gray-500">
                  {new Date(post.createdAt)
                    .toLocaleDateString("ja-JP", {
                      year: "numeric",
                      month: "2-digit",
                      day: "2-digit",
                    })
                    .replaceAll("/", "-")}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {post.categories?.map((item) => (
                    <span
                      key={item.category.id}
                      className="rounded border border-slate-400 px-2 py-0.5 text-xs text-slate-600"
                    >
                      {item.category.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-2 text-lg font-bold">{post.title}</div>

              <div
                className="mb-3 line-clamp-2 text-sm text-gray-700"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <div className="flex justify-end space-x-2">
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="rounded-md bg-indigo-500 px-4 py-1 font-bold text-white hover:bg-indigo-600"
                >
                  編集
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  disabled={isSubmitting}
                  className="rounded-md bg-red-500 px-4 py-1 font-bold text-white hover:bg-red-600 disabled:opacity-50"
                >
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Page;