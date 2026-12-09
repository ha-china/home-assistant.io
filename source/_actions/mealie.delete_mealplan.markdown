---
title: "删除膳食计划"
action: mealie.delete_mealplan
domain: mealie
description: "删除 Mealie 中已有的膳食计划。"
related_actions:
  - mealie.set_mealplan
  - mealie.set_random_mealplan
  - mealie.get_mealplan
  - mealie.update_mealplan
  - mealie.get_recipes
---

使用此动作删除 Mealie 中已有的膳食计划。

{% include actions/ui_header.md %}

要从自动化或脚本中删除膳食计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开已有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mealie: Delete a mealplan**。
6. 选择要使用的 **Mealie instance**，并添加要删除的已有膳食计划 ID。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签，而是由您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要在其上删除膳食计划的 Mealie 实例。
Mealplan ID:
  description: 要删除的膳食计划 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.delete_mealplan`。基本示例如下：

{% example %}
action: |
  action: mealie.delete_mealplan
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    mealplan_id: AN_EXISTING_MEALPLAN_ID
{% endexample %}

这将删除指定的膳食计划。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要在其上规划膳食的 Mealie 配置条目的 ID。
  required: true
  type: string
mealplan_id:
  description: 要删除的膳食计划 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 您可以使用 [`mealie.get_mealplan`](/home-assistant/actions/mealie.get_mealplan/) 动作获取已有的膳食计划。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
