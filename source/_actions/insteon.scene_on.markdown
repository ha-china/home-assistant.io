---
title: "场景开启"
action: insteon.scene_on
domain: insteon
description: "触发一个 Insteon 场景开启。"
related_actions:
  - insteon.scene_off
---

**Insteon: 场景开启** 动作会触发一个 Insteon 场景开启。Insteon 场景是一组会一起响应的设备，由组号或场景号标识。

当您希望自动化激活存储在 Insteon 设备上的场景时，这非常有用，这样所有已关联的设备会同时开启，而无需 Home Assistant 逐个控制它们。

{% include actions/ui_header.md %}

要从自动化或脚本中开启一个 Insteon 场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Insteon: 场景开启**。
6. 输入要开启的场景的 **组** 号。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Group:
  description: 要开启的 Insteon 组号或场景号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `insteon.scene_on`。一个基本示例如下：

{% example %}
action: |
  action: insteon.scene_on
  data:
    group: 25
{% endexample %}

这会开启 Insteon 场景 25。

### YAML 中的选项

{% options_yaml %}
group:
  description: >
    要开启的 Insteon 组号或场景号。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
