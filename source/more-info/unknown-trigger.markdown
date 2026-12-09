---
title: "此触发器没有对应页面"
description: "您请求的触发器没有文档页面。"
sidebar: false
---

您要查找的触发器没有对应的文档页面。这可能有以下几个原因：

- 该触发器来自自定义集成。自定义集成会自行记录其触发器的文档。请查看您安装的自定义集成的文档。
- 该触发器与其他内置触发器一起记录在通用的[自动化触发器](/home-assistant/docs/automation/trigger/)页面上。
- 该触发器已被重命名、移除或弃用。不再受支持的触发器会从文档中移除。如果某个自动化仍在使用它，Home Assistant 通常会在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 下告诉您应该改用什么。

您也可以浏览所有[已记录的触发器](/home-assistant/triggers/)，或使用本页面顶部的搜索功能搜索文档。

<script type="text/javascript">
document.addEventListener("DOMContentLoaded", function () {
  if (
    typeof window.plausible === "function" &&
    window.location.pathname.startsWith("/triggers/")
  ) {
    window.plausible("Unknown trigger", { props: { path: window.location.pathname } });
  }
});
</script>
