"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { cn } from "cn";
import { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fetchErrorMsg, setFetchErrorMsg] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`${res.status}: ${res.statusText}`);
      }
      const data = (await res.json()) as Category[];
      setCategories(data);
      setFetchErrorMsg(null);
    } catch (error) {
      setCategories(null);
      setFetchErrorMsg(
        error instanceof Error ? error.message : "カテゴリの取得に失敗しました",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const load = async () => {
      await fetchCategories();
    };
    void load();
  }, [fetchCategories]);

  const handleDelete = async (category: Category) => {
    if (!window.confirm(`カテゴリ「${category.name}」を本当に削除しますか？`)) {
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/categories/${category.id}`, {
        method: "DELETE",
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`${res.status}: ${res.statusText}`);
      }
      await fetchCategories();
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? `カテゴリの削除に失敗しました\n${error.message}`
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

  if (!categories) {
    return <div className="text-red-500">{fetchErrorMsg}</div>;
  }

  return (
    <main>
      <div className="mb-4 text-2xl font-bold">カテゴリの管理</div>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/categories/new"
          className="rounded-md bg-blue-500 px-4 py-1.5 font-bold text-white hover:bg-blue-600"
        >
          カテゴリの新規作成
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="text-gray-500">カテゴリは1個も作成されていません。</div>
      ) : (
        <div className={cn("space-y-3", isSubmitting && "opacity-50")}>
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between rounded-md border border-slate-300 px-4 py-3"
            >
              <div className="font-bold">{category.name}</div>
              <div className="flex space-x-2">
                <Link
                  href={`/admin/categories/${category.id}`}
                  className="rounded-md bg-indigo-500 px-4 py-1 font-bold text-white hover:bg-indigo-600"
                >
                  編集
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(category)}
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