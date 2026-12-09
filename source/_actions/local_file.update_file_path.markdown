---
title: "更新文件路径"
action: local_file.update_file_path
domain: local_file
description: "更改本地文件摄像头显示的图像文件。"
---

使用此动作可以更改本地文件摄像头显示的图像文件。当其他进程保存了新图像（例如另一台摄像头的快照，或你定期生成的图表），而你想让摄像头开始显示该文件时，这个动作很有用。

{% important %}
新的文件路径必须添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，Home Assistant 无法读取该文件，动作会返回错误。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中更改显示的文件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你想要更新的本地文件摄像头实体。
6. 从该目标显示的动作中，在 **本地文件** 下选择 **更新文件路径**。
7. 在 **文件路径** 字段中，输入新图像文件的完整路径。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
File path:
  description: 要显示的新图像文件的完整路径。该路径必须在 `allowlist_external_dirs` 中被允许。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `local_file.update_file_path`。一个基本示例如下：

{% example %}
action: |
  action: local_file.update_file_path
  target:
    entity_id: camera.front_door
  data:
    file_path: /config/www/images/front_door.jpg
{% endexample %}

这会使 `camera.front_door` 本地文件摄像头显示给定路径下的图像。

### YAML 中的选项

{% options_yaml %}
file_path:
  description: >
    要显示的新图像文件的完整路径。该路径必须在 `allowlist_external_dirs`
    中被允许。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 须知

- 新的文件路径必须添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作无法读取该文件并返回错误。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
