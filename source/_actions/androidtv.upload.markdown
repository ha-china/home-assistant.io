---
title: "上传"
action: androidtv.upload
domain: androidtv
description: "将文件从您的 Home Assistant 实例上传到 Android 或 Fire TV 设备。"
related_actions:
  - androidtv.download
  - androidtv.adb_command
---

使用此动作将文件从您的 Home Assistant 实例上传到您的 Android 或 Fire TV 设备。

{% include actions/ui_header.md %}

要从自动化或脚本中上传文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的 Android 或 Fire TV 设备。
6. 从该目标显示的动作中，选择 **Upload**。
7. 输入 **Device path** 和 **Local path**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Device path:
  description: Android 或 Fire TV 设备上的文件路径。
Local path:
  description: Home Assistant 实例上的文件路径。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `androidtv.upload`。一个基本示例如下：

{% example %}
action: |
  action: androidtv.upload
  target:
    entity_id: media_player.fire_tv_living_room
  data:
    device_path: "/storage/emulated/0/Download/example.txt"
    local_path: "/config/www/example.txt"
{% endexample %}

这会将 `example.txt` 从您的 Home Assistant 实例上传到设备。

### YAML 中的选项

{% options_yaml %}
device_path:
  description: Android 或 Fire TV 设备上的文件路径。
  required: true
  type: string
local_path:
  description: Home Assistant 实例上的文件路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 请注意

- 本地路径必须位于 Home Assistant [被允许访问](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 的目录中。否则，上传将被跳过并记录一条警告。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
