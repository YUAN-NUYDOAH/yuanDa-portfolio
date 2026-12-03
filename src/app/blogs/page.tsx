import Link from "next/link";

export default function BlogPage() {
  return (
    <main className="pointer-events-auto mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-20">
      <h1 className="font-display text-3xl font-bold">博客</h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        暂无文章。实习与项目进展会优先更新在个人主页的作品与经历区块。
      </p>
      <Link href="/" className="mt-8 text-sm underline underline-offset-4">
        返回首页
      </Link>
    </main>
  );
}