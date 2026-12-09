---
title: "重新加载仪表盘资源"
action: lovelace.reload_resources
domain: lovelace
description: "从 YAML 配置重新加载仪表盘资源。"
related_actions:
  - frontend.reload_themes
---

使用此操作可以从 YAML 重新加载您的[仪表盘资源](/home-assistant/dashboards/dashboards/#adding-yaml-dashboards)，而无需重启 Home Assistant。资源是您的仪表盘加载的额外 JavaScript 和 CSS 文件，例如自定义卡片。在 {% term "`configuration.yaml`" %} 文件中修改 `lovelace:` 下的 `resources` 列表后，请运行此操作。

仅当您使用 `resource_mode: yaml` 从 YAML 加载资源时，此操作才可用。如果您在 UI 中管理资源，即在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 中 **Resources** 下的三个点 {% icon "mdi:dots-vertical" %} 菜单中，则无需此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载仪表盘资源：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Dashboards: Reload dashboard resources**。
6. 选择 **Save**。

此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `lovelace.reload_resources`。一个基本示例如下：

{% example %}
action: |
  action: lovelace.reload_resources
{% endexample %}

这将从您的 YAML 配置重新加载仪表盘资源。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 只有管理员才能运行此操作。
- 您也可以从仪表盘中重新加载资源：选择右上角的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reload resources**。
- 如果您的 YAML 配置无法加载，则不会重新加载任何内容，并且此操作会因错误而失败。请查看日志以了解出了什么问题。
- 重新加载后，请刷新浏览器以在已打开的仪表盘中加载新资源。

## 自己试试看

要测试此操作，请打开 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，搜索 **Dashboards: Reload dashboard resources**，然后选择 **Perform action**。刷新浏览器以加载重新加载后的资源。

{% include actions/stuck.md %}

{% include actions/related.md %}
