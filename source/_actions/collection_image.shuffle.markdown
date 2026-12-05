---
title: "随机播放"
action: collection_image.shuffle
domain: collection_image
description: "将图像实体更新为已配置媒体中的随机图像。"
---

使用此动作为合集图像实体随机选择一张新图像。

{% include actions/ui_header.md %}

要通过自动化或脚本更新图像：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您的 collection_image 实体。
6. 在该目标显示的动作中，在 **Collection image** 下，选择 **Shuffle**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `collection_image.shuffle`。一个基本示例如下：

{% example %}
action: |
  action: collection_image.shuffle
  target:
    entity_id: image.my_photos
{% endexample %}

{% include actions/targets.md entity_type="Collection image entity" example="image.my_photos" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}
