---
title: "同步时间"
action: bsblan.sync_time
domain: bsblan
description: "将 Home Assistant 的时间同步到 BSB-LAN 设备。"
related_actions:
  - bsblan.set_hot_water_schedule
---

使用此动作将 Home Assistant 实例的时间同步到您的 BSB-LAN 设备。只有当设备时间与 Home Assistant 时间不一致时才会更新。

这在自动化中非常实用，例如每天同步一次以保持设备时钟准确。

{% include actions/ui_header.md %}

要从自动化或脚本中同步时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **BSB-LAN: Sync time**。
6. 选择要同步的 **设备**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Device:
  description: 要同步时间的 BSB-LAN 设备。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `bsblan.sync_time`。一个基本示例如下：

{% example %}
action: |
  action: bsblan.sync_time
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

这会同步所选 BSB-LAN 设备的时间。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要同步时间的 BSB-LAN 设备。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有当设备时间与 Home Assistant 时间不一致时才会更新。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 每天同步时间

此自动化每天 3:00 同步 BSB-LAN 设备时间。

{% details "YAML example for a daily time sync" %}

{% example %}
automation: |
  alias: "Sync BSB-LAN time daily"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: bsblan.sync_time
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
