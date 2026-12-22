<script lang="ts">
  // Wave C strangler slice 1: Settings category list + navigation.
  // Chỉ sở hữu danh sách danh mục + điều hướng mở/đóng; nội dung từng trang
  // danh mục vẫn do partials/settings.html + js/settings-modal-controller.js quản lý.
  // Giữ NGUYÊN class/data-category/aria-label của bản vanilla để CSS và listener
  // cũ cùng hoạt động; bấm vào phát event bridge cho controller vanilla.

  interface SettingsCategory {
    id: string;
    icon: string;
    name: string;
    subtitle: string;
    ariaLabel: string;
  }

  const categories: SettingsCategory[] = [
    {
      id: 'giao-dien',
      icon: '🎨',
      name: 'Giao diện',
      subtitle: 'Cỡ chữ, màu nhấn, theme, ảnh nền',
      ariaLabel: 'Mở mục Giao diện',
    },
    {
      id: 'nhan-vat-giong',
      icon: '🎭',
      name: 'Nhân vật & Giọng',
      subtitle: 'Tính cách, danh tính, giọng đọc',
      ariaLabel: 'Mở mục Nhân vật & Giọng',
    },
    {
      id: 'model-api-key',
      icon: '⚙️',
      name: 'Model & API Key',
      subtitle: 'Google keys, provider, mã hoá',
      ariaLabel: 'Mở mục Model & API Key',
    },
    {
      id: 'chat-live',
      icon: '📞',
      name: 'Chat & Live',
      subtitle: 'Cuộc gọi, system prompt, nén',
      ariaLabel: 'Mở mục Chat & Live',
    },
    {
      id: 'cong-cu',
      icon: '🌐',
      name: 'Công cụ',
      subtitle: 'Tìm kiếm & đọc link web',
      ariaLabel: 'Mở mục Công cụ',
    },
    {
      id: 'bo-nho-du-lieu',
      icon: '💾',
      name: 'Bộ nhớ & Dữ liệu',
      subtitle: 'Lưu trữ, SQLite, xuất file',
      ariaLabel: 'Mở mục Bộ nhớ & Dữ liệu',
    },
    {
      id: 'he-thong',
      icon: '🔧',
      name: 'Hệ thống',
      subtitle: 'Hiệu năng, observability, phiên bản',
      ariaLabel: 'Mở mục Hệ thống',
    },
  ];

  function openCategory(category: string) {
    try {
      window.dispatchEvent(
        new CustomEvent('jarvis:settings-nav', {
          detail: { action: 'open', category },
        })
      );
    } catch (_) {
      /* controller vanilla vẫn bắt click qua delegation trên container */
    }
  }
</script>

<div class="settings-nav-root" style="display: contents">
  {#each categories as category (category.id)}
    <button
      type="button"
      class="settings-category-item"
      data-category={category.id}
      aria-label={category.ariaLabel}
      onclick={() => openCategory(category.id)}
    >
      <span class="settings-category-icon">{category.icon}</span>
      <span class="settings-category-content">
        <span class="settings-category-name">{category.name}</span>
        <span class="settings-category-subtitle">{category.subtitle}</span>
      </span>
      <span class="settings-category-chevron">›</span>
    </button>
  {/each}
</div>
