---
title: "选择图片"
action: collection_image.select_image
domain: collection_image
description: "将图片实体更新为所选图片。"
---

使用此动作在集合图片实体中显示特定图片。图片可以是来自媒体源的任意图片，无需位于为该实体配置的文件夹中。

{% include actions/ui_header.md %}

要通过自动化或脚本更新图片：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 collection_image 实体。
6. 在该目标显示的动作中，在 **集合图片** 下，选择 **选择图片**。
7. 在 **图片** 下，从媒体浏览器中选择要显示的图片。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Image:
  description: 要显示的图片。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `collection_image.select_image`。基本示例如下：

{% example %}
action: |
  action: collection_image.select_image
  target:
    entity_id: image.my_photos
  data:
    image:
      media_content_id: "media-source://media_source/local/photos/beach.jpg"
      media_content_type: "image/jpeg"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
image:
  description: 要显示的图片。
  required: true
  type: map
  keys:
    media_content_id:
      description: 图片的媒体源 URL，例如 `media-source://media_source/local/photos/beach.jpg`。
      type: string
    media_content_type:
      description: 图片的 MIME 类型，例如 `image/jpeg`。
      type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Collection image entity" example="image.my_photos" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在除夕夜显示节日图片

在 12 月 31 日于您的仪表盘上显示一张节日图片。此示例使用 [Time & Date](/home-assistant/integrations/time_date/) 集成中的 **Date** 传感器，以及存储在[本地媒体](/home-assistant/integrations/media_source/#local-media)的 **holidays** 文件夹中的一张图片。

- **触发器**：模板，`{{ states('sensor.date').endswith('-12-31') }}`
- **动作**：集合图片：选择图片
  - **目标**：My photos（`image.my_photos`）
  - **图片**：从媒体浏览器的 `holidays` 文件夹中选择 `happy_new_year.jpg`

{% details "在除夕夜显示节日图片的 YAML 示例" %}

{% example %}
automation: |
  alias: "Show a New Year's image on December 31"
  triggers:
    - trigger: template
      value_template: "{{ states('sensor.date').endswith('-12-31') }}"
  actions:
    - action: collection_image.select_image
      target:
        entity_id: image.my_photos
      data:
        image:
          media_content_id: "media-source://media_source/local/holidays/happy_new_year.jpg"
          media_content_type: "image/jpeg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}
