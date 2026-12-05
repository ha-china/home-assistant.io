---
title: "重新加载网络存储挂载"
action: hassio.mount_reload
domain: hassio
description: "重新加载网络存储挂载。"
---

使用此操作可以重新加载网络存储挂载，例如用于备份或媒体的网络共享。重新加载会重新连接挂载，当连接断开时（例如在您的 <abbr title="network-attached storage">NAS</abbr> 重启后）非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载网络存储挂载：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Reload network storage mount**。
6. 选择要重新加载的网络存储 **Device**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要重新加载的网络存储挂载。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `hassio.mount_reload`。它需要网络存储挂载的设备 ID：

{% example %}
action: |
  action: hassio.mount_reload
  data:
    device_id: a1b2c3d4e5f60718293a4b5c6d7e8f90
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要重新加载的网络存储挂载的设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此操作。
- 此操作仅在您运行 {% term "Home Assistant Operating System" %} 或 Supervised 安装方式时可用。在 {% term "Home Assistant Container" %} 或 {% term "Home Assistant Core" %} 上不可用。
- 每个网络存储挂载都有一个 **Connected** 二进制传感器。您可以将其用作触发器，在挂载断开连接时自动重新加载。

{% include actions/stuck.md %}

{% include actions/related.md %}
