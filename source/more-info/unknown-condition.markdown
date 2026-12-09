---
title: "此条件没有对应页面"
description: "您请求的条件没有对应的文档页面。"
sidebar: false
---

您要查找的条件没有对应的文档页面。这可能有以下几个原因：

- 该条件来自自定义集成。自定义集成需要自行编写其条件的文档。请查看您安装的自定义集成的文档。
- 该条件已被重命名、移除或弃用。不再受支持的条件会从文档中移除。如果某个自动化仍在使用它，Home Assistant 通常会在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 下告诉您应该改用什么。

您也可以浏览所有[已记录的条件](/home-assistant/conditions/)，或使用本页面顶部的搜索功能搜索文档。

<script type="text/javascript">
document.addEventListener("DOMContentLoaded", function () {
  if (
    typeof window.plausible === "function" &&
    window.location.pathname.startsWith("/conditions/")
  ) {
    window.plausible("Unknown condition", { props: { path: window.location.pathname } });
  }
});
</script>
