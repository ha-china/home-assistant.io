---
title: "拉开门闩"
action: homematicip_cloud.pull_latch
domain: homematicip_cloud
description: "拉开 Homematic IP 门禁开关的门闩，可选择提供其访问授权的 PIN 码。"
related_actions:
  - button.press
---

**HomematicIP Cloud: 拉开门闩**动作会拉开门禁开关（door opener，`HmIP-FLC`、`HmIP-FDC`）的门闩，从而打开门。与门禁开关按钮不同，它可以传递访问授权的 PIN 码。

{% include actions/ui_header.md %}

要在自动化或脚本中拉开门闩：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 拉开门闩**。
6. 选择 **设备**，如果访问授权设有 PIN 码，请输入 **PIN**。
7. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段来选择门禁开关。

### UI 中的选项

{% options_ui %}
Devices:
  description: "要拉开门闩的门禁开关。"
  required: true
PIN:
  description: "访问授权的 PIN 码。仅当为其配置了 PIN 码时才需要。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematicip_cloud.pull_latch`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.pull_latch
  data:
    device_id: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    pin: "1234"
{% endexample %}

这将使用其访问授权的 PIN 码，拉开具有给定设备 ID 的门禁开关的门闩。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: "要拉开门闩的门禁开关的设备 ID。"
  required: true
  type: [string, list]
pin:
  description: "访问授权的 PIN 码。仅当为其配置了 PIN 码时才需要。"
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 必须在 Homematic IP 应用的 **Access Control** 下允许 Home Assistant 控制门禁开关。
- 如果所选设备不是门禁开关，或者访问点拒绝该命令，此动作将报错失败。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
