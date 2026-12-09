---
description: 在 Home Assistant 中设置 Collection image 的说明。
ha_release: 2026.9
ha_domain: collection_image
---

**Collection image** {% term integration %} 集成（integration）会基于集成设置时选择的一个或多个[媒体源文件夹](/home-assistant/integrations/media_source)创建一个[图片实体（entity）](/home-assistant/integrations/image/)。系统会从所选文件夹中随机选择一张图片并显示在该图片实体中。
此图片实体可用于在前端图片卡片中显示动态图片，或作为动态视图背景。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Media:
  description: 用于选择图片的媒体文件夹。
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 使用示例

运行配置流程时，系统会提示你选择一个或多个媒体目录。该集成假定你已经设置了本地媒体源，或提供了媒体源的其他集成。在弹出的媒体浏览器中，前往包含你所需图片的文件夹。要选择文件夹，请在对话框顶部选择 **Pick** 选项。要完成配置流程，请选择 **Create**。例如，如果你选择了一个名为 **Family Pictures** 的文件夹，则会创建一个名为 `image.family_pictures_collection` 的新实体。此实体可以通过以下两种方式之一使用：

 - 像图片卡片这样的卡片可以直接使用该图片实体。在前端创建一个新卡片，在实体浏览器中找到你新的 `image` 实体。点击它并选择一个图片卡片，它将被放置到你的仪表盘上，显示集合中的一张随机图片。每当你调用针对此实体的 `shuffle` 服务时，都会选择一张新图片并自动更新仪表盘。你甚至可以为图片卡片设置点击动作，使其在点击时随机切换，这样每次点击卡片时都会切换到一张新图片（示例）：

```yaml
type: picture
image_entity: image.family_pictures_collection
tap_action:
  action: perform-action
  perform_action: collection_image.shuffle
  target:
    entity_id: image.family_pictures_collection
```  

 - 另一种选择是将此图片实体用作仪表盘背景。在这种情况下，你不会直接定位该图片实体，而是在媒体浏览器中选择其对应的元素。在视图背景选项中，点击“从媒体中选择”以再次启动媒体浏览器。在这种情况下，请选择顶层的“Image”文件夹，其中会有一个名为“Family Pictures Collection”的项目。这也可以根据你选择的任何自动化或 UI 按钮进行动态随机切换。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
