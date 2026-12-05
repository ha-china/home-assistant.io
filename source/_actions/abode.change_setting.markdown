---
title: "更改设置"
action: abode.change_setting
domain: abode
description: "更改 Abode 系统上的一个设置。"
related_actions:
  - abode.capture_image
  - abode.trigger_automation
---

**Abode: 更改设置** 动作会更改 Abode 系统上的一个设置。

有关设置和有效值的完整列表，请参阅 [`jaraco.abode` 设置部分](https://github.com/jaraco/jaraco.abode/blob/main/README.rst#settings)。

{% include actions/ui_header.md %}

要从自动化或脚本中更改设置：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Abode: 更改设置**。
6. 输入要更改的 **设置** 及其新的 **值**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Setting:
  description: 要更改的设置。
  required: true
Value:
  description: 要将设置更改为的值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `abode.change_setting`。一个基本示例如下：

{% example %}
action: |
  action: abode.change_setting
  data:
    setting: "beeper_mute"
    value: "1"
{% endexample %}

这会将 `beeper_mute` 设置更改为 `1`。

### YAML 中的选项

{% options_yaml %}
setting:
  description: 要更改的设置。
  required: true
  type: string
value:
  description: 要将设置更改为的值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
