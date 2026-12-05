---
title: "获取热水器配置文件"
action: osoenergy.get_profile
domain: osoenergy
response: required
description: "获取 OSO Energy 热水器的温度配置文件。"
related_actions:
  - osoenergy.set_profile
---

使用此动作获取热水器的温度配置文件。该配置文件是一个包含 24 个温度的列表，对应您本地时间当天每个小时的温度。例如，索引 1 处的温度对应本地时间 01:00。

{% include actions/ui_header.md %}

要在自动化或脚本中获取热水器配置文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要读取的热水器。
6. 在该目标显示的动作中，在 **OSO Energy** 下，选择 **Get heater profile**。
7. 选择 **Save**。

此动作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `osoenergy.get_profile`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: osoenergy.get_profile
  target:
    entity_id: water_heater.heater
  response_variable: heater_profile
{% endexample %}

这将获取 `water_heater.heater` 的温度配置文件。

{% include actions/targets.md domain="water_heater" %}

## 响应数据

{% include actions/response.md %}

响应以热水器实体 ID 为键。每个实体包含一个 `profile` 列表，其中有 24 个温度，对应您本地时间当天每个小时的温度。

响应的简化示例如下：

```yaml
water_heater.heater:
  profile:
    - 70
    - 70
    - 70
    # ... one value per hour, 24 in total
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
