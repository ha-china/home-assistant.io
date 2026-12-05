---
title: "添加 All-Link"
action: insteon.add_all_link
domain: insteon
description: "将 Insteon 调制解调器置于 All-Linking 模式以链接设备。"
related_actions:
  - insteon.delete_all_link
  - insteon.add_default_links
---

**Insteon: Add All-Link** 动作会将 Insteon 调制解调器（IM）置于 All-Linking 模式，以便您将设备链接到它。调制解调器可以作为控制器（controller）或响应器（responder）进行链接。

当您想要在调制解调器和设备之间手动建立 All-Link 时，此功能非常有用，例如用于扩展或修复让您的 Insteon 设备相互通信的链接。

启动此动作后，请在设备上完成链接：如果调制解调器是控制器，请将其置于链接模式，然后按下设备上的 SET 按钮。如果调制解调器是响应器，请先按下设备上的 SET 按钮，然后将调制解调器置于链接模式。

{% include actions/ui_header.md %}

要从自动化或脚本中启动 All-Linking 模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Insteon: Add All-Link**。
6. 输入 **Group** 编号并选择 **Mode**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

{% options_ui %}
Group:
  description: All-Link 组编号。
  required: true
Mode:
  description: Insteon 调制解调器的链接模式，为 `controller` 或 `responder`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `insteon.add_all_link`。一个基本示例如下所示：

{% example %}
action: |
  action: insteon.add_all_link
  data:
    group: 1
    mode: controller
{% endexample %}

这会将调制解调器置于组 1 的控制器 All-Linking 模式。

### YAML 中的选项

{% options_yaml %}
group:
  description: >
    All-Link 组编号。
  required: true
  type: integer
mode:
  description: >
    Insteon 调制解调器的链接模式。设置为 `controller` 或 `responder`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
