---
title: "获取膳食计划"
action: mealie.get_mealplan
domain: mealie
response: required
description: "获取 Mealie 指定日期范围内的膳食计划。"
related_actions:
  - mealie.set_mealplan
  - mealie.set_random_mealplan
  - mealie.update_mealplan
  - mealie.delete_mealplan
  - mealie.get_recipe
---

使用此动作（action）获取 Mealie 中指定日期范围内的膳食计划。当您想读取今天的晚餐、在仪表盘上显示它，或在通知中发送它时，此功能非常实用。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取膳食计划：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 获取膳食计划**。
6. 选择您要使用的 **Mealie 实例**，并设置您想要的日期范围。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `meal_plan`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要从中获取膳食计划的 Mealie 实例。
Start date:
  description: 膳食计划的开始日期。未设置时默认为今天。
  required: false
End date:
  description: 膳食计划的结束日期。未设置时默认为今天。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `mealie.get_mealplan`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: mealie.get_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    start_date: "2025-06-01"
    end_date: "2025-06-07"
  response_variable: meal_plan
{% endexample %}

这将获取六月份第一周的膳食计划，并将其存储在 `meal_plan` 响应变量中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要从中获取膳食计划的 Mealie 配置条目的 ID。
  required: true
  type: string
start_date:
  description: 膳食计划的开始日期。未设置时默认为今天。
  required: false
  type: string
end_date:
  description: 膳食计划的结束日期。未设置时默认为今天。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回日期范围内的膳食计划条目，位于 `mealplan` 键下。每个条目包括膳食类型（例如 `breakfast` 或 `dinner`）、日期，以及计划中的食谱或备注。

在一个模板传感器中使用响应来列出今天晚餐的简化示例如下：

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: mealie.get_mealplan
        data:
          config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
        response_variable: result
    sensor:
      - name: "Dinner today"
        unique_id: mealie_dinner_today
        state: >
          {% raw %}
          {% for meal in result.mealplan if meal.entry_type == "dinner" -%}
          {{ meal.recipe['name'] if meal.recipe is not none else meal.title -}}
          {{ ", " if not loop.last }}
          {%- endfor %}
          {% endraw %}
```

## 其他须知

- 要在响应中查找食谱的 ID 或 slug，请使用 [`mealie.get_recipes`](/home-assistant/actions/mealie.get_recipes/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
