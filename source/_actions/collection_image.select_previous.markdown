---
title: "选择上一张"
action: collection_image.select_previous
domain: collection_image
description: "将图像实体更新为已配置媒体中的上一张图像。"
---

使用此动作为集合图像实体从已配置的媒体中选择上一张图像。

{% include actions/ui_header.md %}

要通过自动化或脚本更新图像：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 collection_image 实体。
6. 在该目标显示的动作中，在 **Collection image** 下，选择 **Select previous**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Wrap:
  description: 当为 true 且当前选中第一张图像时，该动作会循环回到最后一张图像。如果为 false，则保持选中第一张图像。
  default: false
{% endoptions_ui %}


{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `collection_image.select_previous`。一个基本示例如下：

{% example %}
action: |
  action: collection_image.select_previous
  target:
    entity_id: image.my_photos
{% endexample %}

### YAML 中的选项

{% options_yaml %}
wrap:
  description: 当为 true 且当前选中第一张图像时，该动作会循环回到最后一张图像。如果为 false，则保持选中第一张图像。
  required: false
  default: false
  type: boolean
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Collection image entity" example="image.my_photos" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}
