---
title: "禁用"
action: keba.disable
domain: keba
description: "停止已授权的 Keba 充电站上的充电过程。"
related_actions:
  - keba.enable
  - keba.deauthorize
---

使用此操作可停止 Keba 充电站上的充电过程。该充电站必须已获得授权。

{% caution %}
使用此操作会更改充电站的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中停止充电过程：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Keba Charging Station: Disable**。
6. 选择 **保存**。

此操作不支持目标。在界面中，系统不会提示您选择区域、设备、实体或标签。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `keba.disable`。基本示例如下：

{% example %}
action: |
  action: keba.disable
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
