---
title: "恢复"
action: nzbget.resume
domain: nzbget
description: "恢复 NZBGet 下载队列。"
related_actions:
  - nzbget.pause
  - nzbget.set_speed
---

**NZBGet: 恢复**动作在 NZBGet 下载队列被暂停后重新启动它。它是[暂停](/home-assistant/actions/nzbget.pause/)的对应操作。

这非常适合自动恢复下载，例如在视频通话结束后恢复下载，或在夜间网络空闲时进行下载。

{% include actions/ui_header.md %}

要在自动化或脚本中恢复下载队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **NZBGet: 恢复**。
6. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nzbget.resume`。一个基本示例如下：

{% example %}
action: |
  action: nzbget.resume
{% endexample %}

这将恢复下载队列。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间恢复下载

当所有人都入睡后，恢复 NZBGet，让下载在网络空闲时进行。

- **触发器**：时间，02:00
- **动作**：NZBGet: 恢复

{% details "夜间恢复下载的 YAML 示例" %}

{% example %}
automation: |
  alias: "Resume downloads overnight"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: nzbget.resume
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
