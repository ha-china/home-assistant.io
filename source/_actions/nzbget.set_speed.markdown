---
title: "设置速度"
action: nzbget.set_speed
domain: nzbget
description: "设置 NZBGet 下载队列的速度限制。"
related_actions:
  - nzbget.pause
  - nzbget.resume
---

**NZBGet: 设置速度**动作用于设置 NZBGet 队列的下载速度限制，单位为千字节每秒。将其设置为 `0` 可移除限制，让下载以全速运行。

这非常适合自动限制下载速度，例如在白天限制速度，在夜间解除限制。

{% include actions/ui_header.md %}

要在自动化或脚本中设置下载速度限制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **NZBGet: 设置速度**。
6. 输入您想要应用的**速度**限制。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Speed:
  description: 下载速度限制，单位为千字节每秒。设置为 0 表示不限制。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nzbget.set_speed`。一个基本示例如下：

{% example %}
action: |
  action: nzbget.set_speed
  data:
    speed: 500
{% endexample %}

这会将下载队列限制为每秒 500 千字节。

### YAML 中的选项

{% options_yaml %}
speed:
  description: >
    下载速度限制，单位为千字节每秒。设置为 0 表示
    不限制。
  required: false
  type: integer
  default: 1000
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在白天限制下载速度

在白天限制下载速度，并在夜间解除限制。

- **触发器**：时间，08:00
- **动作**：NZBGet: 设置速度

{% details "在白天限制下载速度的 YAML 示例" %}

{% example %}
automation: |
  alias: "Throttle downloads during the day"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: nzbget.set_speed
      data:
        speed: 500
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
