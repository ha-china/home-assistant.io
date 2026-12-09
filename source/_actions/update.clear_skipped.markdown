---
title: "清除跳过的更新"
action: update.clear_skipped
domain: update
description: "从更新中移除跳过版本的标记。"
related_actions:
  - update.install
  - update.skip
---

使用此操作可以从您之前跳过的更新中移除跳过版本的标记，以便更新通知再次显示。

{% include actions/ui_header.md %}

要在自动化或脚本中清除跳过的更新：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要清除的更新。
6. 在该目标显示的动作中，选择 **Clear skipped update**。
7. 选择 **Save**。

### 界面中的选项

此操作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `update.clear_skipped`。一个基本示例如下：

{% example %}
action: |
  action: update.clear_skipped
  target:
    entity_id: update.my_light_bulb
{% endexample %}

这会从 `update.my_light_bulb` 中移除跳过版本的标记。

### YAML 中的选项

此操作除了目标之外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此操作仅影响您之前使用[跳过更新（Skip update）](/home-assistant/actions/update.skip/)操作跳过的更新。
- 清除标记后，实体会恢复为 `on` 状态，更新通知会再次显示。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每周清除跳过的更新

按计划恢复之前跳过的更新，例如作为每周的更新提醒。

- **触发器**：时间：周一 09:00
- **动作**：清除跳过的更新
  - **目标**：办公室路由器更新

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Clear skipped updates every week"
    triggers:
      - trigger: time
        at: "09:00:00"
    conditions:
      - condition: time
        weekday:
          - mon
    actions:
      - action: update.clear_skipped
        target:
          entity_id: update.office_router_firmware
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
