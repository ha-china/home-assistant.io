---
description: Home Assistant Repairs（修复）会告知您在 Home Assistant 安装中发现的问题。
ha_release: 2022.8
ha_domain: repairs
---

**Home Assistant Repairs**（修复）{% term integration %} 会告知您在 Home Assistant 实例中发现的问题，这些问题应当被修复，以确保您的实例现在和将来都能保持健康并持续运行。

## 配置

repairs 集成默认已启用，无需任何操作即可启用。您可以在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中找到 Home Assistant Repairs 仪表盘。

{% my repairs badge %}

## 如何使用

如果 Home Assistant 在您的 Home Assistant 实例中发现需要您介入修复的问题，它会在 repairs 仪表盘中创建一个新问题。

就像[更新](/home-assistant/integrations/update/)一样，repairs 仪表盘中待处理问题的数量会显示在侧边栏的“Settings”菜单项上。

<p class='img'>
<img class="no-shadow" src='/home-assistant/images/integrations/repairs/number-of-repairs.png' alt='Screenshot showing the number of updates and repairs pending on the settings menu item in the sidebar'>
设置菜单项会显示待处理的更新数量和可修复的问题数量。
</p>

前往 {% my repairs title="**Settings** > **System** > **Repairs**" %} 查看需要您关注的问题列表。

列表中列出的每个问题，要么让您可以直接在仪表盘中修复该问题，要么为您提供如何解决所报告问题的相关信息。

保持系统更新且没有问题，将有助于您维护系统，使其保持稳定并面向未来。
