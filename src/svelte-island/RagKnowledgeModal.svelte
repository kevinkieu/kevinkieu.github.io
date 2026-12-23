<script lang="ts">
  const tabs = [
    { id: 'memory', label: '🧠 Trí nhớ Cá nhân (Second Brain)' },
    { id: 'docs', label: '📚 Tài liệu & PDF RAG Studio' },
    { id: 'test', label: '🔍 Thử nghiệm Truy vấn (RAG Tester)' },
    { id: 'tiers', label: '🕸️ Trí nhớ & Đồ thị' },
  ];

  let activeTab = $state('memory');

  function switchTab(tab: string) {
    activeTab = tab;
    (window as any).JarvisRAGKnowledgeModal?.switchRagTab?.(tab);
  }

  function onTabChanged(event: Event) {
    const tab = (event as CustomEvent<{ tab?: string }>).detail?.tab;
    if (tab && tabs.some(item => item.id === tab)) activeTab = tab;
  }

  $effect(() => {
    window.addEventListener('jarvis-rag-tab-changed', onTabChanged);
    return () => window.removeEventListener('jarvis-rag-tab-changed', onTabChanged);
  });
</script>

<div class="modal-header">
  <div style="display: flex" class="u-5f9774bd">
    <h3 class="u-3c822929">🧠 Kho Tri Thức Cá Nhân &amp; RAG Studio</h3>
    <span class="badge u-cca7f48b">gemini-embedding-2</span>
  </div>
  <button class="close-btn icon-btn" aria-label="Đóng">×</button>
</div>

<div class="rag-tabs-header">
  {#each tabs as tab}
    <button
      type="button"
      class:active={activeTab === tab.id}
      class="rag-tab-btn"
      data-tab={tab.id}
      id={`rag-tab-${tab.id}`}
      onclick={() => switchTab(tab.id)}
    >
      {tab.label}
    </button>
  {/each}
</div>

<div id="rag-modal-pane-slot" class="rag-modal-body u-1f5eb5ca" style="display: flex"></div>
