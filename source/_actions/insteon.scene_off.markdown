---
title: "场景关闭"
action: insteon.scene_off
domain: insteon
description: "触发 Insteon 场景将其关闭。"
related_actions:
  - insteon.scene_on
---

**Insteon: Scene off**（场景关闭）动作会触发一个 Insteon 场景将其关闭。Insteon 场景是一组会一起响应的设备，由组号或场景号标识。

当您希望某个自动化去停用存储在 Insteon 设备上的场景时，这会非常有用，这样所有关联的设备会同时关闭，而无需 Home Assistant 逐个控制。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭一个 Insteon 场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Insteon: Scene off**。
6. 输入要关闭的场景的 **组** 号。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Group:
  description: 要关闭的 Insteon 组号或场景号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `insteon.scene_off`。一个基本示例如下：

{% example %}
action: |
  action: insteon.scene_off
  data:
    group: 25
{% endexample %}

这会关闭 Insteon 场景 25。

### YAML 中的选项

{% options_yaml %}
group:
  description: >
    要关闭的 Insteon 组号或场景号。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
