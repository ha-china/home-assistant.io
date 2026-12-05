---
title: "选择最后一张"
action: collection_image.select_last
domain: collection_image
description: "将图像实体更新为所配置媒体中的最后一张图像。"
---

使用此动作为集合图像（collection image）实体从所配置的媒体中选择最后一张图像。

{% include actions/ui_header.md %}

要通过自动化或脚本更新图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您的 collection_image 实体。
6. 在该目标显示的动作中，在 **集合图像** 下，选择 **选择最后一张**。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `collection_image.select_last`。一个基本示例如下：

{% example %}
action: |
  action: collection_image.select_last
  target:
    entity_id: image.my_photos
{% endexample %}

{% include actions/targets.md entity_type="Collection image entity" example="image.my_photos" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}
