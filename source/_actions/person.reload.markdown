---
title: 重新加载人员
action: person.reload
domain: person
description: "从 YAML 配置中重新加载人员。"
---

**Person: Reload persons**（人员：重新加载人员）动作会从 YAML 重新加载人员定义。在修改了 YAML 定义的人员并希望 Home Assistant 无需重启即可应用这些更改时，可以使用该动作。

此动作仅重新加载在 YAML 中定义的人员。它不会更改您在 UI 中管理的人员。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）以新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Person: Reload persons**（人员：重新加载人员）。
6. 选择 **Save**（保存）。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `person.reload`：

{% example %}
action: |
  action: person.reload
{% endexample %}

这会重新加载在 YAML 中定义的人员。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 此动作仅重新加载 YAML 定义的人员。
- 您在 UI 中添加或编辑的人员不会被此动作更改。
- 如果您没有修改过 YAML，运行此动作不会产生任何可见的变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从辅助元素重新加载 YAML 定义的人员

如果您想通过仪表盘简单地应用人员更改，可以单独创建一个 {% term helper %}，并让它触发此动作。

- **触发器**：状态改变
  - **实体**：Reload persons 辅助元素
  - **到**：On
- **动作**：Person: Reload persons

{% details "从辅助元素重新加载人员的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reload persons from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.reload_persons
      to: "on"
  actions:
    - action: person.reload
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.reload_persons
{% endexample %}

{% enddetails %}

### 自动化：在定时同步后重新加载 YAML 定义的人员

如果另一个进程在设定时间之前更新了您的人员 YAML，您可以调度此动作，让 Home Assistant 自动获取这些更改。

- **触发器**：时间
  - **在时间**：`03:05`
- **动作**：Person: Reload persons

{% details "在定时同步后重新加载人员的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reload persons after nightly YAML sync"
  triggers:
    - trigger: time
      at: "03:05:00"
  actions:
    - action: person.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
