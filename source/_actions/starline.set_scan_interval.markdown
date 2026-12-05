---
title: "设置扫描间隔"
action: starline.set_scan_interval
domain: starline
description: "设置 Home Assistant 获取 StarLine 实体（entity）更新的频率。"
---

使用此动作设置 Home Assistant 获取 StarLine 实体更新的频率。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置扫描间隔：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **StarLine: Set scan interval**。
6. 以秒为单位输入 **Scan interval**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体或标签（label）。

### 用户界面中的选项

{% options_ui %}
Scan interval:
  description: 获取更新的频率，以秒为单位。支持的范围是 10 到 86400。由于 StarLine API 的速率限制，不建议使用低于 90 的值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `starline.set_scan_interval`。一个基本示例如下：

{% example %}
action: |
  action: starline.set_scan_interval
  data:
    scan_interval: 180
{% endexample %}

这会每三分钟获取一次 StarLine 实体更新。

### YAML 中的选项

{% options_yaml %}
scan_interval:
  description: >
    获取更新的频率，以秒为单位。支持的范围是 10 到 86400。由于 StarLine API 的速率限制，不建议使用低于 90 的值。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
