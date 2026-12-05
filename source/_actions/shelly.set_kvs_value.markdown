---
title: "设置 Shelly KVS 值"
action: shelly.set_kvs_value
domain: shelly
description: "将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。"
related_actions:
  - shelly.get_kvs_value
---

使用此操作将一个值存储到 Shelly 设备的键值存储（KVS）中。KVS 是设备上的一个小型存储空间，Shelly 脚本会在其中保存值。一个常见的用途是将值从 Home Assistant 传递给设备脚本，例如脚本在下一次运行时读取的设定值。该值可以是文本、数字、布尔值、空值、映射或列表。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 KVS 值：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Shelly: Set Shelly KVS value**。
6. 将 **设备** 设置为 Shelly 设备，将 **键** 设置为存储该值所用的名称，并将 **值** 设置为要存储的值。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要存储该值的 Shelly 设备。
Key:
  description: 存储该值所用的键的名称。
Value:
  description: 要存储的值。可以是文本、数字、布尔值、空值、映射或列表。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `shelly.set_kvs_value`。一个基本示例如下：

{% example %}
action: |
  action: shelly.set_kvs_value
  data:
    device_id: e4c0e031f68a8fbe08c50eda5e189a70
    key: "target_temperature"
    value: 21
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要存储该值的 Shelly 设备。
  required: true
  type: string
key:
  description: 存储该值所用的键的名称。
  required: true
  type: string
value:
  description: 要存储的值。可以是文本、数字、布尔值、空值、映射或列表。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- KVS 操作仅适用于非休眠的 Shelly 第二代及更新版本的设备。
- 设置一个已存在的键会覆盖其当前值。

{% include actions/stuck.md %}

{% include actions/related.md %}
