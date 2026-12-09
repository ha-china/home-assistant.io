---
title: "更新膳食计划"
action: mealie.update_mealplan
domain: mealie
response: optional
description: "更新 Mealie 中现有的膳食计划。"
related_actions:
  - mealie.set_mealplan
  - mealie.set_random_mealplan
  - mealie.get_mealplan
  - mealie.delete_mealplan
  - mealie.get_recipes
---

使用此动作更新 Mealie 中现有的膳食计划。您可以计划一个食谱或一条膳食备注。

它返回的数据是更新后的膳食计划。

{% include actions/ui_header.md %}

要从自动化或脚本中更新膳食计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mealie: Update a mealplan**。
6. 选择要使用的 **Mealie instance**，并填写所需的选项。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 用于计划膳食的 Mealie 实例。
Mealplan ID:
  description: 要更新的现有膳食计划 ID。
  required: true  
Date:
  description: 计划膳食的日期。
Entry type:
  description: 膳食类型。可以是 breakfast、lunch、dinner、side、dessert、snack 或 drink 之一。
Recipe ID:
  description: 要计划的食谱的 ID 或 slug。如果您想改为计划一条膳食备注，请将此字段留空。
  required: false
Meal note title:
  description: 要计划的膳食备注的标题。如果您想改为计划一个食谱，请将此字段留空。
  required: false
Note text:
  description: 膳食备注的描述。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.update_mealplan`。一个基本示例如下：

{% example %}
action: |
  action: mealie.update_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    mealplan_id: AN_EXISTING_MEALPLAN_ID
    date: "2025-06-01"
    entry_type: dinner
    recipe_id: roasted-tomato-soup
{% endexample %}

这会将现有膳食计划更新为在指定日期晚餐时安排 `roasted-tomato-soup` 食谱。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 用于计划膳食的 Mealie 配置条目的 ID。
  required: true
  type: string
mealplan_id:
  description: 要更新的膳食计划 ID。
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

## 其他须知

- 请提供要计划的食谱（`recipe_id`）或膳食备注（`note_title`，可选带 `note_text`）。
- 您可以使用 [`mealie.get_mealplan`](/home-assistant/actions/mealie.get_mealplan/) 动作获取现有的膳食计划。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
