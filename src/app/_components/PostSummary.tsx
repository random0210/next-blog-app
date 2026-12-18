"use client";
import Link from "next/link";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
};

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-5">
      <Link href={`/posts/${post.id}`} className="block space-y-2">
        {/* ▼ ここから日付・カテゴリの表示を追加 ▼ */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-500">
            {new Date(post.createdAt).toLocaleDateString("sv-SE")}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {post.categories.map((category) => (
              <span
                key={category.id}
                className="rounded border border-slate-400 px-2 py-0.5 text-xs text-slate-600"
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>
        {/* ▲ ここまで ▲ */}

        <div className="text-base font-bold text-slate-900 sm:text-lg">
          {post.title}
        </div>
        <div
          className="line-clamp-3 text-sm leading-relaxed text-slate-600 sm:text-base"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Link>
    </div>
  );
};

export default PostSummary;