---
title: "设置膳食计划"
action: mealie.set_mealplan
domain: mealie
response: optional
description: "在 Mealie 中为特定日期计划一个食谱或膳食备注。"
related_actions:
  - mealie.set_random_mealplan
  - mealie.get_mealplan
  - mealie.delete_mealplan
  - mealie.update_mealplan
  - mealie.get_recipes
---

使用此操作在 Mealie 中为特定日期计划一餐。您可以计划一个食谱或一条膳食备注。

它返回的数据是已创建的膳食计划。

{% include actions/ui_header.md %}

要从自动化或脚本中设置膳食计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mealie: 设置膳食计划**。
6. 选择您要使用的 **Mealie 实例**，并填写您需要的选项。
7. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 用于计划膳食的 Mealie 实例。
Date:
  description: 计划膳食的日期。
Entry type:
  description: 膳食类型。可以是早餐、午餐、晚餐、配菜、甜点、零食或饮品之一。
Recipe ID:
  description: 要计划的食谱的 ID 或 slug。请提供食谱或膳食备注之一。
  required: false
Meal note title:
  description: 膳食备注的标题。请提供食谱或膳食备注之一。
  required: false
Note text:
  description: 膳食备注的描述。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `mealie.set_mealplan`。一个基本示例如下：

{% example %}
action: |
  action: mealie.set_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    date: "2025-06-01"
    entry_type: dinner
    recipe_id: roasted-tomato-soup
{% endexample %}

这会在给定日期的晚餐计划 `roasted-tomato-soup` 食谱。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 用于计划膳食的 Mealie 配置条目的 ID。
  required: true
  type: string
date:
  description: 计划膳食的日期。
  required: true
  type: string
entry_type:
  description: "膳食类型。可以是：`breakfast`、`lunch`、`dinner`、`side`、`dessert`、`snack` 或 `drink` 之一。"
  required: true
  type: string
recipe_id:
  description: 要计划的食谱的 ID 或 slug。
  required: false
  type: string
note_title:
  description: 膳食备注的标题。
  required: false
  type: string
note_text:
  description: 膳食备注的描述。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

## 了解更多

- 请提供要计划的食谱（`recipe_id`）或膳食备注（`note_title`，可选 `note_text`）之一。
- 若要计划一个随机食谱，请使用 [`mealie.set_random_mealplan`](/home-assistant/actions/mealie.set_random_mealplan/) 动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
