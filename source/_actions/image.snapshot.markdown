---
title: "拍摄图像快照"
action: image.snapshot
domain: image
description: "将图像实体中的当前图像保存到文件。"
---

使用此动作可将图像实体中的当前图片保存到文件，例如在图像每次变化时保留一份副本。

{% include actions/ui_header.md %}

要从自动化或脚本拍摄图像快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要捕获的图像实体。
6. 从该目标显示的动作中，选择 **拍摄图像快照**。
7. 设置保存快照的 **文件名**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Filename:
  description: 保存快照的文件的完整路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，引用此动作时请使用 `image.snapshot`。一个基本示例如下：

{% example %}
action: |
  action: image.snapshot
  target:
    entity_id: image.front_door
  data:
    filename: "/config/www/snapshot.jpg"
{% endexample %}

这会将 `image.front_door` 的当前图像保存到 `/config/www/snapshot.jpg`。

### YAML 中的选项

{% options_yaml %}
filename:
  description: 保存快照的文件的完整路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="image" %}

## 须知

- 目标必须是图像实体。
- **文件名** 中的路径必须位于 Home Assistant 被允许写入的目录内。
- 默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/snapshot.jpg` 或 `/media/snapshot.jpg` 这样的路径无需额外设置即可使用。要保存到其他位置（例如 `/tmp`），请将该目录添加到 {% term "`configuration.yaml`" %} 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用带时间戳的文件名保存图像快照

每当图像发生变化时保存一份快照，并在文件名中保留日期和时间，使每次捕获都存储为单独的文件。

- **触发器**：状态改变
  - **实体**：前门
- **动作**：拍摄图像快照
  - **目标**：前门图像
  - **文件名**：包含当前日期和时间的路径

{% details "Show example YAML for saving a snapshot with a timestamp" %}

{% example %}
automation: |
  - alias: "Save an image snapshot when it changes"
    triggers:
      - trigger: state
        entity_id: image.front_door
    actions:
      - action: image.snapshot
        target:
          entity_id: image.front_door
        data:
          filename: "/config/www/front_door_{{ now().strftime('%Y%m%d-%H%M%S') }}.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
