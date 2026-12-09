---
description: 在 Home Assistant 中使用本地文件作为摄像头的说明。
ha_release: 0.22
ha_domain: local_file
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**本地文件（Local file）**摄像头{% term integration %}允许你将磁盘上的图像文件作为摄像头集成到 Home Assistant 中。如果文件系统上的图像被更新，Home Assistant 中显示的图像也会随之更新。可以使用 `local_file.update_file_path` 动作通过自动化来更新图像。

`local_file` 摄像头例如可以与各种在本地保存临时图像的摄像头平台配合使用。它也可以用来显示你定期渲染的图表，然后该图表会显示在 Home Assistant 中。

{% note %}
必须将文件路径添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中，集成才能读取它。
{% endnote %}

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}
