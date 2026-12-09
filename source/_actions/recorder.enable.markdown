---
title: "启用 Recorder"
action: recorder.enable
domain: recorder
description: "恢复将事件和状态变化记录到数据库。"
related_actions:
  - recorder.disable
  - recorder.purge
  - recorder.purge_entities
  - recorder.get_statistics
---

使用此动作可以在您通过[禁用 Recorder](/home-assistant/actions/recorder.disable/)动作停止记录后，恢复将事件和状态变化保存到数据库。当临时的不记录期结束，您希望历史记录重新开始时，此功能非常实用。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中启用 recorder：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 从动作列表中，搜索并选择 **Recorder: Enable Recorder**。
6. 选择**保存**。

### 界面中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `recorder.enable`。一个基本示例如下：

{% example %}
action: |
  action: recorder.enable
{% endexample %}

### YAML 中的选项

此动作没有任何选项。

## 了解更多

- 此动作与[禁用 Recorder](/home-assistant/actions/recorder.disable/)动作相反。只有在此前已禁用记录的情况下才会生效。
- 在 recorder 被禁用期间发生的事件和状态变化不会被恢复。从此时起，只会记录新的活动。

{% include actions/stuck.md %}

{% include actions/related.md %}
