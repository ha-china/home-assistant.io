---
title: "请求数据"
action: keba.request_data
domain: keba
description: "从 Keba 充电站请求新数据。"
related_actions:
  - keba.set_current
---

使用此动作从 Keba 充电站请求新数据。充电站会发送一次更新，使相关实体反映其最新状态。

{% caution %}
使用此动作会改变充电站的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要在自动化或脚本中请求新数据：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Request data**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `keba.request_data`。基本示例如下：

{% example %}
action: |
  action: keba.request_data
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
