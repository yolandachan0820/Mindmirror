import Link from "next/link";

import { Logo } from "@/components/logo";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-6 sm:px-10">
        <Logo />
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-10 pb-16">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            隐私与数据说明
          </h1>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              MindMirror 不是什么
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              MindMirror 不是 AI 聊天机器人，也不提供心理咨询或医疗建议。它只帮你客观整理每天写下的内容，不会给出诊断、评判或建议。如果你正在经历持续的情绪困扰，请寻求专业心理咨询师或医生的帮助。
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              我们收集什么数据
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              你的邮箱（用于登录）、你每天写下的记录内容、可选填写的心情等级，以及 AI 生成的整理结果。仅此而已，我们不会额外收集你的位置、设备信息或其他与产品无关的数据。
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              数据存放在哪里
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              所有数据存储在 Supabase 提供的数据库中，并设置了严格的访问规则：任何人（包括我们自己）都无法直接查看属于你的记录，只有你登录后的账号才能读取和修改自己的数据。
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              AI 整理是如何工作的
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              当你提交一条记录时，内容会被发送给 Google 提供的 Gemini API，用于生成当日的整理摘要和情绪关键词，处理完成后结果会存回你的账号下。这个过程是自动化的，目前产品里没有任何功能会把你写的内容展示给我们团队查看。
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              如何删除你的数据
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              你可以随时在{" "}
              <Link
                href="/settings"
                className="text-foreground underline underline-offset-4"
              >
                设置
              </Link>{" "}
              页面清空自己的所有记录，这个操作会永久删除，无法恢复。
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              有问题？
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              如果你对数据处理方式有任何疑问，欢迎随时联系我们。
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}