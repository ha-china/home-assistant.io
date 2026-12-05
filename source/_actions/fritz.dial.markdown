---
title: "拨打电话号码"
action: fritz.dial
domain: fritz
description: "让 FRITZ!Box 拨打一个电话号码。"
related_actions:
  - fritz.set_guest_wifi_password
---

使用此动作让您的 FRITZ!Box 拨打一个电话号码。当您希望连接的电话作为通知响起时，这非常实用，例如在前门检测到移动时让家里的电话响铃。

{% include actions/ui_header.md %}

要从自动化或脚本中拨打电话号码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **FRITZ!Box Tools: Dial a phone number**。
6. 选择用于拨号的 **FRITZ!Box device**，并设置 **Phone number** 和 **Maximum ring duration**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
FRITZ!Box device:
  description: 用于拨号的 FRITZ!Box。
Phone number:
  description: 要拨打的电话号码。
Maximum ring duration:
  description: 拨号后响铃的最大秒数。实际响铃时间可能会更短，取决于被呼叫电话的设置。默认为 15 秒。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `fritz.dial`。一个基本示例如下：

{% example %}
action: |
  action: fritz.dial
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    number: "**9"
    max_ring_seconds: 15
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 用于拨号的 FRITZ!Box。
  required: true
  type: string
number:
  description: 要拨打的电话号码。
  required: true
  type: string
max_ring_seconds:
  description: 拨号后响铃的最大秒数。实际响铃时间可能会更短，取决于被呼叫电话的设置。默认为 15 秒。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

- 拨打 `**9` 会让连接到 FRITZ!Box 的所有内部电话响铃，可用作门铃或警报信号。
- 最大响铃时长可在 1 到 300 秒之间。

{% include actions/stuck.md %}

{% include actions/related.md %}
