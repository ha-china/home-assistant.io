---
title: "恢复所有浇水"
action: rainmachine.unpause_watering
domain: rainmachine
description: "恢复所有已暂停的浇水活动。"
related_actions:
  - rainmachine.pause_watering
  - rainmachine.stop_all
---

**RainMachine: 恢复所有浇水**动作会恢复 RainMachine 控制器上所有通过[暂停所有浇水](/home-assistant/actions/rainmachine.pause_watering/)暂停的浇水活动。当你希望浇水在暂停期限自然结束之前继续进行时，可以使用此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复浇水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Unpause all watering**。
6. 选择 **Controller**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Controller:
  description: 需要恢复其浇水活动的控制器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.unpause_watering`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.unpause_watering
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    需要恢复其浇水活动的控制器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
