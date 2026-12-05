---
title: "设置 OBD 扫描间隔"
action: starline.set_scan_obd_interval
domain: starline
description: "设置 Home Assistant 获取 StarLine OBD 更新的频率。"
---

使用此动作设置 Home Assistant 从 StarLine 设备获取 <abbr title="On-board diagnostics">OBD</abbr>（车载诊断）信息的频率。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 OBD 扫描间隔：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **StarLine: Set scan OBD interval**。
6. 以秒为单位输入 **扫描间隔**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Scan interval:
  description: 获取 OBD 更新的频率，以秒为单位。必须介于 180 和 86400 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `starline.set_scan_obd_interval`。一个基本示例如下：

{% example %}
action: |
  action: starline.set_scan_obd_interval
  data:
    scan_interval: 600
{% endexample %}

这会每 10 分钟获取一次 OBD 信息。

### YAML 中的选项

{% options_yaml %}
scan_interval:
  description: >
    获取 OBD 更新的频率，以秒为单位。必须介于 180 和 86400 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
