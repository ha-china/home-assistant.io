---
title: "设置警报面板时间"
action: risco.set_time
domain: risco
description: "设置 Risco 警报面板的时间。"
---

使用此操作来设置 Risco 警报面板的时钟，例如在断电或时间变更后使其与 Home Assistant 保持同步。

{% include actions/ui_header.md %}

要从自动化或脚本中设置警报面板时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Risco: Set the alarm panel time**。
6. 选择要设置的警报面板对应的 **Config entry**，并可选择设置 **Time**。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要设置时间的 Risco 警报面板。
  required: true
Time:
  description: 要发送到警报面板的时间。留空则使用 Home Assistant 系统时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `risco.set_time`：

{% example %}
action: |
  action: risco.set_time
  data:
    config_entry_id: 1b9a8a9d2c3e4f5061728394a5b6c7d8
{% endexample %}

这会将警报面板的时钟设置为当前的 Home Assistant 系统时间。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要设置时间的 Risco 警报面板。
  required: true
  type: string
time:
  description: 要发送到警报面板的时间。留空则使用 Home Assistant 系统时间。
  required: false
  type: datetime
{% endoptions_yaml %}

## 了解更多

- 仅在本地连接时才能设置面板时间，通过 Risco Cloud 则不可用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：保持警报面板时钟同步

每晚将警报面板时钟与 Home Assistant 系统时间重新同步，使其在断电或夏令时变更后仍保持准确。

- **触发器**：时间：03:00:00
- **动作**：Risco: Set the alarm panel time
  - **Config entry**：您的 Risco 警报面板

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Sync the Risco alarm panel clock"
    triggers:
      - trigger: time
        at: "03:00:00"
    actions:
      - action: risco.set_time
        data:
          config_entry_id: 1b9a8a9d2c3e4f5061728394a5b6c7d8
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
