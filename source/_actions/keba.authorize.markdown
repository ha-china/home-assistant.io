---
title: "授权"
action: keba.authorize
domain: keba
description: "授权 Keba 充电桩上的充电过程。"
related_actions:
  - keba.deauthorize
  - keba.enable
---

使用此动作可授权 Keba 充电桩上的充电过程。它使用您配置中定义的 RFID 标签。

{% caution %}
使用此动作会改变充电桩的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中授权充电过程：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Authorize**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `keba.authorize`。基本示例如下：

{% example %}
action: |
  action: keba.authorize
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
