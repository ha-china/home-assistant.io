---
title: "浏览"
action: browser.browse_url
domain: browser
description: "在运行 Home Assistant 的机器上，使用默认浏览器打开一个 URL。"
---

使用此动作可在运行 Home Assistant 的机器上，使用默认浏览器打开一个网页。这适用于 Home Assistant 运行在连接了屏幕的计算机上的场景，例如壁挂式仪表盘或自助终端，而你想让自动化打开某个特定页面。

该 URL 会在主机上打开，而不是在你用于查看 Home Assistant 的设备上打开。

{% include actions/ui_header.md %}

要从自动化或脚本中打开 URL：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **浏览器: 浏览**。
6. 在 **URL** 字段中，输入你想要打开的网址。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
URL:
  description: 要在运行 Home Assistant 的机器上使用默认浏览器打开的网址。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `browser.browse_url`。一个基本示例如下所示：

{% example %}
action: |
  action: browser.browse_url
  data:
    url: "https://www.home-assistant.io"
{% endexample %}

这会在主机上使用默认浏览器打开 Home Assistant 网站。

### YAML 中的选项

{% options_yaml %}
url:
  description: 要在运行 Home Assistant 的机器上使用默认浏览器打开的网址。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
