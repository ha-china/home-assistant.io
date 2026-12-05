---
title: 搜索
action: roku.search
domain: roku
description: "在 Roku 设备上打开搜索屏幕并输入搜索关键词。"
---

使用此动作（action）可以模拟在 Roku 设备上打开搜索屏幕并输入关键词。当您想通过自动化（automation）或脚本（script）直接跳转到电影、节目或应用的搜索结果，而无需拿起遥控器时，这非常方便。

{% include actions/ui_header.md %}

要从自动化或脚本中进行搜索：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要在其上进行搜索的 Roku 媒体播放器。
6. 在该目标显示的动作中，在 **Roku** 下，选择 **Search**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Keyword:
  description: 要搜索的关键词。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `roku.search`。一个基本示例如下：

{% example %}
action: |
  action: roku.search
  target:
    entity_id: media_player.roku
  data:
    keyword: "Space Jam"
{% endexample %}

这将在 Roku 设备上打开搜索屏幕并搜索 "Space Jam"。

### YAML 中的选项

{% options_yaml %}
keyword:
  description: 要搜索的关键词。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 搜索在 Roku 设备本身上打开。您可以对结果执行哪些操作取决于设备上安装的应用。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
