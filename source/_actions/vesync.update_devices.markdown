---
title: 更新设备
action: vesync.update_devices
domain: vesync
description: "轮询 VeSync 服务器以查找并添加任何新设备。"
---

**VeSync: 更新设备**动作会轮询您账户的 VeSync 服务器，并将任何新设备添加到 Home Assistant。在 VeSync 应用中设置新设备后使用它，这样设备无需等待或重启即可显示在 Home Assistant 中。

{% include actions/ui_header.md %}

要从自动化或脚本中更新设备：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **VeSync: 更新设备**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `vesync.update_devices`：

{% example %}
action: |
  action: vesync.update_devices
{% endexample %}

这会轮询 VeSync 服务器，并添加它找到的任何新设备。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 在 VeSync 应用中添加设备后运行此动作，可立即将其引入 Home Assistant。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
