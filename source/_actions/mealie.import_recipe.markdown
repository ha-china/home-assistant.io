---
title: 导入菜谱
action: mealie.import_recipe
domain: mealie
response: optional
description: "从 URL 将菜谱导入 Mealie。"
related_actions:
  - mealie.get_recipe
  - mealie.get_recipes
---

使用此动作（action）从 URL 将菜谱导入 Mealie。

它返回的数据是已导入的菜谱。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中导入菜谱：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Mealie: Import recipe**。
6. 选择您要使用的 **Mealie instance**，并设置菜谱的 URL。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `imported_recipe`。
8. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label），而是让您选择 Mealie 实例。

### 用户界面中的选项

{% options_ui %}
Mealie instance:
  description: 要将菜谱导入到的 Mealie 实例。
URL to the recipe:
  description: 要导入的菜谱的 URL。
Include tags:
  description: 将网站上的标签与菜谱一起包含进来。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mealie.import_recipe`。一个基本示例如下：

{% example %}
action: |
  action: mealie.import_recipe
  data:
    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID
    url: "https://example.com/recipes/roasted-tomato-soup"
{% endexample %}

这会将给定 URL 的菜谱导入到 Mealie 中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要将菜谱导入到的 Mealie 配置条目的 ID。
  required: true
  type: string
url:
  description: 要导入的菜谱的 URL。
  required: true
  type: string
include_tags:
  description: 将网站上的标签与菜谱一起包含进来。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应中包含已导入的菜谱。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
