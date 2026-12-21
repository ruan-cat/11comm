# 子代理合规检查报告不可盲信（2026-03-19）

- **问题现象**：合规检查子代理报告 `complaint/order.vue` 和 `repair/appraise-reply.vue` 使用了 `<view class="section-title">` 而非 `<FormSectionTitle>`，但实际读取文件后发现这两个文件已经正确使用了 `<FormSectionTitle>`。
- **实际根因**：子代理在读取文件前 60 行时，只看到了 CSS 中的 `.section-title` 类名（样式定义），误认为模板中使用了旧写法。
- **关键误导点**：`.section-title { ... }` 在 `<style>` 段中的类定义，与模板中 `<view class="section-title">` 的使用是两件不同的事，子代理混淆了两者。
- **有效修复**：主 agent 直接用 Grep 搜索 `FormSectionTitle` 和 `<view class="section-title` 关键词，快速确认了实际使用情况，绕过了子代理的误报。
- **验证方式**：`Grep "<view class=\"section-title"` 在目标文件中结果为空，`Grep "FormSectionTitle"` 有结果。
- **后续约束**：
  1. 子代理的合规检查报告，特别是"使用了旧写法"类的报告，**必须用 Grep 独立验证，不可直接信任**。
  2. 检查"是否使用了某个组件"时，要同时搜索**模板区域**，不能被 style 区域的同名 CSS 类误导。
  3. 在基于子代理报告修改代码前，**至少用一个 Grep 命令确认问题确实存在**。
