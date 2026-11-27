<script setup lang="ts">
import { useData } from 'vitepress';
const { frontmatter } = useData();

function fmtDate(val: unknown): string {
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  const s = String(val || '2026-11-26');
  return s.length >= 10 ? s.slice(0, 10) : s;
}
</script>

<template>
  <aside
    v-if="frontmatter.pageLayout !== 'home'"
    class="cw-source-note"
    data-pagefind-ignore="all"
  >
    <div class="cw-source-grid">
      <div class="cw-author-inline">
        <img src="/images/avatar.webp" alt="编辑团队头像" width="24" height="24" class="cw-author-avatar" />
        <strong>编辑署名：</strong>
        <span>{{ frontmatter.author || '客户端百科研究组' }}</span>
      </div>
      <div>
        <strong>发布 / 更新时间：</strong>
        <span>{{ fmtDate(frontmatter.pubDate) }} / {{ fmtDate(frontmatter.updatedDate || frontmatter.pubDate) }}</span>
      </div>
      <div>
        <strong>核实日期：</strong>
        <span>{{ fmtDate(frontmatter.verifiedAt) }}</span>
      </div>
    </div>

    <div v-if="Array.isArray(frontmatter.sources) && frontmatter.sources.length" class="cw-source-links">
      <strong>参考资料与原始来源：</strong>
      <ul>
        <li v-for="(src, idx) in frontmatter.sources" :key="idx">
          <a
            v-if="typeof src === 'object' && src.url && src.url.startsWith('http')"
            :href="src.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ src.label || src.url }}
          </a>
          <span v-else>{{ typeof src === 'string' ? src : src.label }}</span>
        </li>
      </ul>
    </div>

    <p class="cw-source-disclaimer">
      信息准确与纠错说明：本站技术资料基于公开项目仓库、官方文档及标注批次测试证据整理，不虚构未实测数据。发现过期或错误记录可通过
      <a href="/about/corrections">内容纠错与更新申请</a> 反馈。
    </p>
  </aside>
</template>

<style scoped>
.cw-source-note {
  margin-top: 2.25rem;
  padding: 1rem 1.15rem;
  background: var(--cw-surface);
  border: 1px solid var(--cw-border);
  border-radius: 10px;
  font-size: 0.85rem;
  color: var(--cw-ink-2);
}

.cw-source-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-bottom: 0.6rem;
}

.cw-author-inline {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.cw-author-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--cw-border-strong);
}

.cw-source-links ul {
  margin: 0.35rem 0 0.5rem 1.15rem;
  padding: 0;
}

.cw-source-disclaimer {
  margin: 0.5rem 0 0;
  color: var(--cw-muted);
  font-size: 0.82rem;
}
</style>
