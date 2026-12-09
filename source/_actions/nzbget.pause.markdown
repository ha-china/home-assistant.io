---
title: "暂停"
action: nzbget.pause
domain: nzbget
description: "暂停 NZBGet 下载队列。"
related_actions:
  - nzbget.resume
  - nzbget.set_speed
---

**NZBGet: 暂停** 动作会暂停 NZBGet 下载队列。下载将停止，直到您使用 [恢复](/home-assistant/actions/nzbget.resume/) 再次恢复。

这个动作非常适合自动释放您的网络连接，例如，在进行视频通话或观看流媒体电影时暂停下载。

{% include actions/ui_header.md %}

要在自动化或脚本中暂停下载队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当……时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **NZBGet: 暂停**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nzbget.pause`。一个基本示例如下：

{% example %}
action: |
  action: nzbget.pause
{% endexample %}

这会暂停下载队列。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：视频通话期间暂停下载

当视频通话开始时，暂停 NZBGet，以免它占用带宽。

- **触发器**：状态改变
  - **实体**：视频通话辅助元素（helper）
  - **到**：开启
- **动作**：NZBGet: 暂停

{% details "通话期间暂停下载的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause downloads during calls"
  triggers:
    - trigger: state
      entity_id: input_boolean.video_call
      to: "on"
  actions:
    - action: nzbget.pause
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
