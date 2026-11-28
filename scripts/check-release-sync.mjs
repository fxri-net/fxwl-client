// 发版链路：package.json 版本须与 CHANGELOG 最新版本块一致
// 只读检查，接入 verify；docs/changelog.md 的镜像一致性由 check-changelog-doc.mjs 负责
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
const changelog = readFileSync(join(root, "CHANGELOG.md"), "utf8")
const top = /^##\s+v?(\d+\.\d+\.\d+)/m.exec(changelog)
if (!top) {
  console.error("✖ CHANGELOG 未找到版本块标题（形如 ## 1.2.3）")
  process.exit(1)
}
if (top[1] !== pkg.version) {
  console.error(`✖ 版本不一致：package.json ${pkg.version} / CHANGELOG ${top[1]}`)
  process.exit(1)
}
console.log(`✔ 版本一致：${pkg.version}（package.json 与 CHANGELOG）`)
