---
title: "提交电视剧请求"
action: ombi.submit_tv_request
domain: ombi
description: "在 Ombi 中搜索电视剧并请求第一个结果。"
related_actions:
  - ombi.submit_movie_request
  - ombi.submit_music_request
---

**Ombi: Submit TV request**（Ombi：提交电视剧请求）动作会按名称在您的 Ombi 实例中搜索电视剧，并为第一个匹配结果提交请求。您可以选择要请求哪些季。

当您想在不打开 Ombi 界面的情况下请求某部剧集时，这个功能非常方便，例如通过语音助手或仪表盘按钮。

{% include actions/ui_header.md %}

要从自动化或脚本中提交电视剧请求：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Ombi: Submit TV request**。
6. 输入要搜索的剧集 **名称**，并选择要请求的 **季**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Name:
  description: 要搜索的电视剧。
  required: true
Season:
  description: "要请求哪些季：第一季、最新一季，或所有季。默认为最新一季。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ombi.submit_tv_request`。一个基本示例如下：

{% example %}
action: |
  action: ombi.submit_tv_request
  data:
    name: "Breaking Bad"
    season: all
{% endexample %}

这会在 Ombi 中搜索该剧集并请求其所有季。

### YAML 中的选项

{% options_yaml %}
name:
  description: >
    要搜索的电视剧。
  required: true
  type: string
season:
  description: >
    要请求哪些季。可选值为 `first`、`latest` 或 `all`。
  required: false
  default: latest
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：点击按钮时请求剧集

当您按下仪表盘按钮时，在 Ombi 中请求特定剧集的最新一季。

- **触发器**：状态改变
  - **实体**：电视剧请求辅助元素
- **动作**：Ombi: Submit TV request

{% details "通过按钮请求剧集的 YAML 示例" %}

{% example %}
automation: |
  alias: "Request show of the week"
  triggers:
    - trigger: state
      entity_id: input_button.tv_request
  actions:
    - action: ombi.submit_tv_request
      data:
        name: "Breaking Bad"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
