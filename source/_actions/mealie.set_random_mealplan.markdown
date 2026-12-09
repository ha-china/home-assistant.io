---
title: "设置随机膳食计划"
action: mealie.set_random_mealplan
domain: mealie
response: optional
description: "在 Mealie 中为特定日期计划一个随机食谱。"
related_actions:
  - mealie.set_mealplan
  - mealie.get_mealplan
  - mealie.update_mealplan
  - mealie.delete_mealplan
---

使用此动作在 Mealie 中为特定日期计划一个随机食谱。

它返回的数据是创建的膳食计划。

{% include actions/ui_header.md %}

要从自动化或脚本中设置随机膳食计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mealie: Set random mealplan**。
6. 选择您要使用的 **Mealie instance**，并设置日期和膳食类型。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。您改为选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要为其计划膳食的 Mealie 实例。
Date:
  description: 计划膳食的日期。
Entry type:
  description: 膳食类型。可以是早餐（breakfast）、午餐（lunch）、晚餐（dinner）、配菜（side）、甜点（dessert）、零食（snack）或饮品（drink）之一。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `mealie.set_random_mealplan`。一个基本示例如下：

{% example %}
action: |
  action: mealie.set_random_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    date: "2025-06-01"
    entry_type: dinner
{% endexample %}

这将在给定日期计划一个随机的晚餐食谱。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要为其计划膳食的 Mealie 配置条目的 ID。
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
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

## 了解更多

- 若要计划特定食谱或膳食备注，请使用 [`mealie.set_mealplan`](/home-assistant/actions/mealie.set_mealplan/) 动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
