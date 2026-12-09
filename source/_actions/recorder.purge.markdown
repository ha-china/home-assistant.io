---
title: "清理 Recorder 数据库"
action: recorder.purge
domain: recorder
description: "从 Recorder 数据库中清理旧数据。"
related_actions:
  - recorder.purge_entities
  - recorder.enable
  - recorder.disable
  - recorder.get_statistics
---

使用此动作从 Recorder 数据库中清理旧数据。它会删除早于您保留天数的活动和状态变更，这有助于控制数据库的大小。当您想释放空间或控制增长时，这非常实用，例如定期运行清理。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中清理数据库：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中，搜索并选择 **Recorder: Purge Recorder database**。
6. 设置您想要使用的选项。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Days to keep:
  description: 要保留的历史记录天数，从今天往前计算。例如，值为 7 表示保留最近一周并删除更早的所有内容。如果省略，Recorder 将使用其配置中设置的天数。
  required: false
Repack:
  description: 重写整个数据库以尝试释放磁盘空间。这是一项繁重的操作，可能会导致运行变慢，并在运行期间临时占用更多磁盘空间。
  required: false
Apply filter:
  description: 在基于时间的清理之外，还应用 Recorder 配置中的实体和活动过滤器。适用于删除误记录的数据。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `recorder.purge`。一个基本示例如下：

{% example %}
action: |
  action: recorder.purge
  data:
    keep_days: 7
{% endexample %}

### YAML 中的选项

{% options_yaml %}
keep_days:
  description: 要保留的历史记录天数，从今天往前计算。例如，值为 7 表示保留最近一周并删除更早的所有内容。如果省略，Recorder 将使用其配置中设置的天数。
  required: false
  type: integer
repack:
  description: 重写整个数据库以尝试释放磁盘空间。这是一项繁重的操作，可能会导致运行变慢，并在运行期间临时占用更多磁盘空间。
  required: false
  type: boolean
  default: false
apply_filter:
  description: 在基于时间的清理之外，还应用 Recorder 配置中的实体和活动过滤器。适用于删除误记录的数据。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 值得了解

- 清理不会立即减少磁盘占用，但会显著减缓后续增长。要回收磁盘空间，请使用 **Repack** 选项，但请注意这是一项繁重的操作。
- 要删除特定实体、域或模式的数据，而不是基于时间的清理，请使用 [Purge Recorder entities](/home-assistant/actions/recorder.purge_entities/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
