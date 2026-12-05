---
title: "继电器"
action: lcn.relays
domain: lcn
description: "设置继电器状态。"
related_actions:
  - lcn.led
  - lcn.lock_keys
  - lcn.pck
---

此动作可一次性设置 LCN 模块上八个继电器的状态。您需要以一个由八个字符组成的字符串提供状态，其中每个字符控制一个继电器。

每个字符代表一个继电器的状态变化：

- `1`：打开
- `0`：关闭
- `T`：切换
- `-`：不改变

例如，`T---001-` 会切换继电器 1，保持继电器 2 到 4 不变，关闭继电器 5 和 6，打开继电器 7，并保持继电器 8 不变。

{% include actions/ui_header.md %}

要在自动化或脚本中设置继电器状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Relays**。
6. 在 **设备** 字段中选择 LCN 模块或分组，并输入继电器 **状态** 字符串。
7. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段来选择 LCN 模块或分组。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要发送命令的 LCN 模块或分组。
  required: true
State:
  description: "以八个字符的字符串表示的继电器状态，使用 `1`（打开）、`0`（关闭）、`T`（切换）和 `-`（不改变）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lcn.relays`。一个基本示例如下：

{% example %}
action: |
  action: lcn.relays
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    state: "T---001-"
{% endexample %}

这会将字符串所描述的继电器状态变化应用到所选模块。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
state:
  description: >
    以八个字符的字符串表示的继电器状态，使用 `1`（打开）、
    `0`（关闭）、`T`（切换）和 `-`（不改变）。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
