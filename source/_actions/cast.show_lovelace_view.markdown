---
title: "通过 Google Cast 显示仪表盘视图"
action: cast.show_lovelace_view
domain: cast
description: "在 Google Cast 设备上显示仪表盘视图。"
---

使用此动作（action）在 Google Cast 设备上显示特定的仪表盘视图，例如将楼下的总览显示在厨房的显示屏上。这是 Home Assistant Cast 功能，可以通过自动化（automation）或脚本（script）触发。

您需要选择 Cast 设备、要显示的视图，以及可选地指定该视图所属的仪表盘（dashboard）。

{% include actions/ui_header.md %}

要从自动化或脚本中显示仪表盘视图：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Google Cast: 通过 Google Cast 显示仪表盘视图**。
6. 在 **实体（entity）** 字段中选择 Cast 设备，并输入要显示的 **视图路径**。可选地，如果该视图不在您的默认仪表盘上，请设置 **仪表盘路径**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 要在其上显示仪表盘视图的 Cast 媒体播放器。
  required: true
View path:
  description: 要显示的仪表盘视图的 URL 路径。
  required: true
Dashboard path:
  description: 要显示的仪表盘的 URL 路径。未设置时默认为 `lovelace`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `cast.show_lovelace_view`。一个基本示例如下：

{% example %}
action: |
  action: cast.show_lovelace_view
  data:
    entity_id: media_player.kitchen
    dashboard_path: lovelace-cast
    view_path: downstairs
{% endexample %}

这将在厨房的 Cast 设备上显示 `lovelace-cast` 仪表盘的 `downstairs` 视图。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要在其上显示仪表盘视图的 Cast 媒体播放器。
  required: true
  type: string
view_path:
  description: 要显示的仪表盘视图的 URL 路径。
  required: true
  type: string
dashboard_path:
  description: 要显示的仪表盘的 URL 路径。未设置时默认为 `lovelace`。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- Home Assistant Cast 要求您的 Home Assistant 安装可以通过 HTTPS 访问。如果您使用 Home Assistant Link，这已经自动处理好了。否则，请配置 [**外部 URL**](/home-assistant/integrations/homeassistant/#external_url)。
- 每个仪表盘视图都需要配置 **视图路径** 才能正常工作。请参阅[视图文档](/home-assistant/dashboards/views/#path)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
