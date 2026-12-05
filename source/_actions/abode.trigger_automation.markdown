---
title: "触发自动化"
action: abode.trigger_automation
domain: abode
description: "在您的 Abode 系统上触发一个自动化。"
related_actions:
  - abode.capture_image
  - abode.change_setting
---

**Abode: Trigger automation** 动作会触发在您的 Abode 系统中设置的自动化。

Abode 自动化在 Home Assistant 中以开关实体（entity）的形式表示，因此您需要选择与要运行的自动化相匹配的开关。

{% include actions/ui_header.md %}

要从自动化或脚本中触发 Abode 自动化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Abode: Trigger automation**。
6. 选择要触发的 Abode 自动化对应的 **Entity**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 代表要触发的 Abode 自动化的一个或多个开关。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `abode.trigger_automation`。一个基本示例如下：

{% example %}
action: |
  action: abode.trigger_automation
  data:
    entity_id: switch.away_mode
{% endexample %}

这会触发由 `switch.away_mode` 表示的 Abode 自动化。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    代表您的 Abode 自动化的开关的实体 ID 或实体 ID 列表。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
