---
title: "提交电影请求"
action: ombi.submit_movie_request
domain: ombi
description: "在 Ombi 中搜索电影并请求第一个结果。"
related_actions:
  - ombi.submit_music_request
  - ombi.submit_tv_request
---

**Ombi: 提交电影请求**动作会按名称在您的 Ombi 实例中搜索电影，并为第一个匹配结果提交请求。

当您想在不打开 Ombi 界面的情况下请求一部电影时，这非常方便，例如通过语音助手或仪表盘按钮。

{% include actions/ui_header.md %}

要从自动化或脚本中提交电影请求：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Ombi: 提交电影请求**。
6. 输入要搜索的电影 **名称**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Name:
  description: 要搜索的电影。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ombi.submit_movie_request`。一个基本示例如下：

{% example %}
action: |
  action: ombi.submit_movie_request
  data:
    name: "Beverly Hills Cop"
{% endexample %}

这会在 Ombi 中搜索该电影并请求第一个匹配结果。

### YAML 中的选项

{% options_yaml %}
name:
  description: >
    要搜索的电影。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：点击按钮时请求一部电影

当您按下仪表盘按钮时，在 Ombi 中请求一部特定的电影。

- **触发器**：状态改变
  - **实体**：电影请求辅助元素
- **动作**：Ombi: 提交电影请求

{% details "YAML example for requesting a movie from a button" %}

{% example %}
automation: |
  alias: "Request movie of the week"
  triggers:
    - trigger: state
      entity_id: input_button.movie_request
  actions:
    - action: ombi.submit_movie_request
      data:
        name: "Beverly Hills Cop"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
