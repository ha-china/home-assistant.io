---
title: 配置
action: deconz.configure
domain: deconz
description: "设置 deCONZ 中设备端点的某个属性，或 deCONZ 服务本身的属性。"
related_actions:
  - deconz.device_refresh
  - deconz.remove_orphaned_entries
---

使用此动作可以通过 deCONZ 的 [REST API](https://dresden-elektronik.github.io/deconz-rest-doc/about_rest/) 直接更改 deCONZ 中的设置。您可以针对特定的设备端点（如灯具或传感器），或更改 deCONZ 服务本身的配置。当 deCONZ 暴露了 Home Assistant 自身未显示的设置时，这会非常有用。

{% important %}
只有拥有管理员权限的用户才能运行此动作。
{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **deCONZ: 配置**。
6. 填写您想要使用的选项。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 代表您想要配置的 deCONZ 中设备端点的 Home Assistant 实体。请提供实体或路径之一。
Path:
  description: "deCONZ 端点的完整路径，例如 `/lights/1/state`。如果您同时提供了实体，则此路径会被视为该实体设备路径的子路径，例如 `/state`。"
Configuration payload:
  description: "您想要更改的数据，以 JSON 对象形式表示。例如，`{\"on\": true}`。"
Bridge identifier:
  description: 每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `deconz.configure`。一个基本示例如下：

{% example %}
action: |
  action: deconz.configure
  data:
    entity: light.living_room
    data:
      on: true
{% endexample %}

这会打开 `light.living_room` 实体所代表的灯具。

### YAML 中的选项

{% options_yaml %}
entity:
  description: 代表您想要配置的 deCONZ 中设备端点的 Home Assistant 实体。请提供实体或字段之一。
  required: false
  type: string
field:
  description: "deCONZ 端点的完整路径，例如 `/lights/1/state`。如果您同时提供了实体，则此路径会被视为该实体设备路径的子路径，例如 `/state`。"
  required: false
  type: string
data:
  description: "您想要更改的数据，以 JSON 对象形式表示。例如，`{\"on\": true}`。"
  required: true
  type: map
bridgeid:
  description: 每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
  required: false
  type: string
{% endoptions_yaml %}

## 其他须知

- 您必须提供实体或字段之一。如果两者都提供，字段将被视为实体设备路径下的子路径。
- 如果您未提供网桥标识符，并且运行了多个 deCONZ 集成，则此动作将使用您的主 deCONZ 网关。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
