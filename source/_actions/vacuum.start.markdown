---
title: "启动吸尘器"
action: vacuum.start
domain: vacuum
description: "在吸尘器上启动或恢复清洁任务。"
---

**启动吸尘器**动作会向吸尘器发送启动或恢复命令，开始或继续清洁任务。

当您希望机器人按计划开始工作、在暂停后恢复工作，或在家中无人时自动开始清洁时，可以使用此动作。

{% include actions/ui_header.md %}

要在自动化中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个自动化，或选择**创建自动化**。
3. 在**添加动作**部分，搜索并选择**启动吸尘器**。
4. 选择一个或多个吸尘器实体（entity）或一个区域。
5. 根据需要进行配置，然后选择**保存**。

{% include actions/yaml_header.md %}

{% example %}
action: |
  action: vacuum.start
  target:
    entity_id:
      - vacuum.downstairs
      - vacuum.upstairs
{% endexample %}

这将启动 `vacuum.downstairs` 和 `vacuum.upstairs`。

`entity_id` 是可选的；省略它则以所有吸尘器为目标。

### YAML 中的选项

{% options_yaml %}
target:
  description: The vacuum, area, or device to start cleaning.
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 背景知识

- 此动作仅在您的吸尘器支持启动功能时有效。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离开后开始清洁

当最后一个人离开家时，此自动化会启动楼下的吸尘器，以便在家中无人时进行清洁。

- **触发器**：地理围栏占用已清空
  - **地理围栏（zone）**：Home（`zone.home`）
- **动作**：启动吸尘器
  - **目标**：楼下的吸尘器

{% details "YAML example for starting the vacuum when nobody is home" %}

{% example %}
automation: |
  alias: "Start vacuum when house is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.downstairs
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
