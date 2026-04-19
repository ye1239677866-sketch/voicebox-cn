import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { GITHUB_REPO } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Linux 安装 - Voicebox',
  description: '在 Linux 上从源码构建 Voicebox。克隆、设置、构建，三步完成。',
};

export default function LinuxInstall() {
  return (
    <>
      <Navbar />

      <section className="relative pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-6">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">在 Linux 上安装</h1>

          <p className="mt-4 text-muted-foreground">
            我们正在解决 CI 问题，暂时无法提供可靠的 Linux 预编译二进制文件。
            在此期间，从源码构建非常简单，只需几分钟。
          </p>

          <div className="mt-10 space-y-6">
            {/* Prerequisites */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                前置条件
              </h2>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>
                  <a
                    href="https://git-scm.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:underline"
                  >
                    Git
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.rust-lang.org/tools/install"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:underline"
                  >
                    Rust
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/casey/just#installation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:underline"
                  >
                    just
                  </a>{' '}
                  — 通过{' '}
                  <code className="text-xs bg-muted px-1.5 py-0.5 rounded">cargo install just</code> 安装
                </li>
                <li>
                  <a
                    href="https://bun.sh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:underline"
                  >
                    Bun
                  </a>
                </li>
                <li>
                  Tauri 系统依赖 —{' '}
                  <a
                    href="https://v2.tauri.app/start/prerequisites/#linux"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:underline"
                  >
                    查看 Tauri 文档
                  </a>
                </li>
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                从源码构建
              </h2>
              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-sm">
                  <div className="text-muted-foreground select-none"># 克隆仓库</div>
                  <div>git clone https://github.com/jamiepine/voicebox.git</div>
                  <div>cd voicebox</div>
                </div>

                <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-sm">
                  <div className="text-muted-foreground select-none">
                    # 安装所有依赖（Python venv、JS 依赖等）
                  </div>
                  <div>just setup</div>
                </div>

                <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-sm">
                  <div className="text-muted-foreground select-none"># 构建应用</div>
                  <div>just build</div>
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                构建的应用位于{' '}
                <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                  tauri/src-tauri/target/release/bundle/
                </code>
              </p>
            </div>

            {/* Dev mode */}
            <div>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-3">
                或以开发模式运行
              </h2>
              <div className="rounded-lg border border-border bg-card/60 p-4 font-mono text-sm">
                <div className="text-muted-foreground select-none">
                  # 启动开发服务器（支持热重载）
                </div>
                <div>just dev</div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-4 text-sm">
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub 仓库
            </a>
            <a
              href={`${GITHUB_REPO}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              报告问题
            </a>
            <a
              href={`${GITHUB_REPO}/blob/main/CONTRIBUTING.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              贡献指南
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
