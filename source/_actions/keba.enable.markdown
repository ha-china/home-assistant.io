---
title: "启用"
action: keba.enable
domain: keba
description: "在已授权的 Keba 充电桩上启动充电过程。"
related_actions:
  - keba.disable
  - keba.authorize
---

使用此动作在 Keba 充电桩上启动充电过程。充电桩必须已经过授权。

{% caution %}
使用此动作会改变充电桩的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中启动充电过程：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Enable**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `keba.enable`。一个基本示例如下：

{% example %}
action: |
  action: keba.enable
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
