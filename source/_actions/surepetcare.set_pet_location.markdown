---
title: "设置宠物位置"
action: surepetcare.set_pet_location
domain: surepetcare
description: "手动将宠物的位置设置为室内或室外。"
---

使用此操作可手动将宠物的位置设置为室内或室外。当宠物进出时未被检测到时，可以用它来修正位置。

{% include actions/ui_header.md %}

要从自动化或脚本中设置宠物的位置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sure Petcare: Set pet location**。
6. 输入 **Pet name** 并选择一个 **Location**。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Pet name:
  description: 您想要设置位置的宠物的名称。
  required: true
Location:
  description: "宠物的位置：Inside 或 Outside。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `surepetcare.set_pet_location`。一个基本示例如下：

{% example %}
action: |
  action: surepetcare.set_pet_location
  data:
    pet_name: My_cat
    location: Inside
{% endexample %}

这会将名为 "My_cat" 的宠物的位置设置为室内。

### YAML 中的选项

{% options_yaml %}
pet_name:
  description: 您想要设置位置的宠物的名称。
  required: true
  type: string
location:
  description: "宠物的位置。为 `Inside` 或 `Outside` 之一。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
