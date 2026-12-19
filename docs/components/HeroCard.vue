<script setup lang="ts">
// 首页右侧卡片：桌面终端窗口示意，展示地址接入、展示态与悬浮导航胶囊
</script>

<template>
  <div class="fx-hero-card fx-window">
    <div class="fx-window-bar">
      <span class="fx-window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="fx-window-title">方弦物联：桌面终端</span>
    </div>
    <div class="fx-window-address">
      <span class="fx-window-url">http://192.168.1.20:8080</span>
      <span class="fx-window-badge">已接入</span>
    </div>
    <div class="fx-window-body">
      <span class="fx-window-line fx-w-80"></span>
      <span class="fx-window-line fx-w-60"></span>
      <span class="fx-window-line fx-w-70"></span>
      <div class="fx-window-capsule">
        <span>← 返回</span>
        <span>⌂ 首页</span>
        <span>⚙ 设置</span>
      </div>
    </div>
    <p class="fx-window-note">开机自启 · 全屏 · 置顶 · 悬浮导航</p>
  </div>
</template>

<style scoped>
.fx-hero-card {
  width: 100%;
  padding: 16px;
  border: 1px solid var(--fx-border, var(--vp-c-divider));
  border-radius: 16px;
  background: var(--fx-bg, var(--vp-c-bg));
  box-shadow: 0 10px 30px var(--fx-shadow, rgba(29, 33, 41, 0.08));
  color: var(--fx-text-1, var(--vp-c-text-1));
  font-size: 13px;
  line-height: 1.5;
}

.fx-window-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--fx-border, var(--vp-c-divider));
}

.fx-window-dots {
  display: inline-flex;
  gap: 5px;
}

.fx-window-dots i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--fx-border, var(--vp-c-divider));
}

.fx-window-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--fx-text-2, var(--vp-c-text-2));
}

.fx-window-address {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  padding: 8px 10px;
  border: 1px solid var(--fx-border, var(--vp-c-divider));
  border-radius: 8px;
  background: var(--fx-bg-alt, var(--vp-c-bg-alt));
}

.fx-window-url {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--vp-font-family-mono, ui-monospace, monospace);
  font-size: 12px;
  color: var(--fx-text-2, var(--vp-c-text-2));
}

.fx-window-badge {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--fx-accent-soft, var(--vp-c-brand-soft));
  color: var(--fx-accent, var(--vp-c-brand-1));
  font-size: 11px;
  font-weight: 600;
}

.fx-window-body {
  position: relative;
  margin-top: 12px;
  padding: 14px 12px 44px;
  border-radius: 10px;
  background: var(--fx-bg-alt, var(--vp-c-bg-alt));
}

.fx-window-line {
  display: block;
  height: 8px;
  margin-bottom: 8px;
  border-radius: 4px;
  background: var(--fx-bg-soft, var(--vp-c-bg-soft));
}

.fx-w-80 {
  width: 80%;
}

.fx-w-60 {
  width: 60%;
}

.fx-w-70 {
  width: 70%;
}

.fx-window-capsule {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--fx-border, var(--vp-c-divider));
  border-radius: 999px;
  background: var(--fx-bg, var(--vp-c-bg));
  box-shadow: 0 4px 12px var(--fx-shadow, rgba(29, 33, 41, 0.08));
  font-size: 11px;
  color: var(--fx-text-2, var(--vp-c-text-2));
}

.fx-window-capsule span {
  padding: 2px 8px;
  border-radius: 999px;
  white-space: nowrap;
}

.fx-window-capsule span:first-child {
  background: var(--fx-accent-soft, var(--vp-c-brand-soft));
  color: var(--fx-accent, var(--vp-c-brand-1));
  font-weight: 600;
}

.fx-window-note {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--fx-text-3, var(--vp-c-text-3));
}
</style>
